"""Exercise the CX36 macros using Klipper v0.13.0 file output only."""

import json
from pathlib import Path
import re
import subprocess
import sys
from tempfile import TemporaryDirectory

HERE = Path(__file__).resolve().parent
CHECK = """
[gcode_macro CHECK_CX]
gcode:
    {% set c = printer["gcode_macro _CX"] %}
    {% set pos = printer.gcode_move.gcode_position %}
    {% set i = params.T|int %}
    {% if c.tool != i or (pos.x-150)|abs > 0.001 or (pos.y-100)|abs > 0.001 or (pos.z-10)|abs > 0.001 %}
        {action_raise_error("Bad return " ~ pos ~ " tool " ~ c.tool)}
    {% endif %}
    {% if c.hot and i >= 0 and printer.toolhead.extruder != ("extruder" if i == 0 else "extruder" ~ i) %}
        {action_raise_error("Bad active extruder")}
    {% endif %}
    {action_respond_info("PASS tool " ~ i)}
"""


def configuration(armed, hot, offset):
    template = (HERE / "printer-8H-snippets.cfg").read_text(encoding="utf-8")
    template = "\n".join(s.removeprefix("# ") for s in template.splitlines())
    # The host simulator uses numeric pins and has no TMC UART or switches.
    cfg = template[template.index("[mcu]"):template.index("[safe_z_home]")]
    cfg = re.sub(r"(?ms)^\[tmc2209 .*?\n\n", "", cfg)
    cfg = cfg.replace("tmc2209_stepper_x:virtual_endstop", "PG6")
    for name, value in dict(X_STOP=302, Y_MIN=-22, Y_STOP=310,
                            Z_SWITCH=0, Z_MAX=250).items():
        cfg = cfg.replace(f"<{name}>", str(value))
    if hot:
        cfg += "[mcu dock]\nserial: /dev/null\n"
        cfg += template[template.index("[extruder]"):template.index("[heater_bed]")]
        cfg = re.sub(r"<T\d_SENSOR>", "Generic 3950", cfg)
        cfg = re.sub(r"<T\d_K[PDI]>", "10", cfg)
        cfg = cfg.replace("<CALIBRATED_DISTANCE_PER_MOTOR_REV>", "4.5")
    pins = {}

    def number(match):
        return pins.setdefault(match[0], str(len(pins) + 1))

    cfg = re.sub(r"P[A-Z]\d+", number, cfg)
    macros = (HERE / "toolchange-8H.cfg").read_text(encoding="utf-8")
    if armed:
        macros = macros.replace("variable_enabled: 0", "variable_enabled: 1")
    if hot:
        macros = macros.replace("variable_hot: 0", "variable_hot: 1")
    if offset:
        for axis, value in zip("xyz", [.3, -.2, .1]):
            prefix = "variable_d" + axis + ": [0.,"
            if prefix + "0.," not in macros:
                raise ValueError("Run with the original RC3 zero offsets")
            macros = macros.replace(prefix + "0.,", prefix + str(value) + ",")
    return cfg + "\n" + macros + CHECK


def test(klipper, name, commands, expected=""):
    with TemporaryDirectory() as temp:
        tmp = Path(temp)
        firmware = json.loads((klipper / "out/klipper.dict").read_text())
        # Only the scale is needed for simulated thermistor inputs.
        firmware["config"]["ADC_MAX"] = 4095
        (tmp / "sim.dict").write_text(json.dumps(firmware))
        cfg = configuration(name != "locked", name == "queues", name == "offset")
        if name == "short_travel":
            cfg = cfg.replace("position_min: -22", "position_min: -21")
        (tmp / "sim.cfg").write_text(cfg, encoding="utf-8")
        (tmp / "sim.gcode").write_text(commands + "\n")
        result = subprocess.run(
            [sys.executable, str(klipper / "klippy/klippy.py"), "sim.cfg",
             "-d", "sim.dict", "-d", "dock=sim.dict", "-i", "sim.gcode",
             "-o", "sim.out", "-l", "sim.log"],
            cwd=tmp, capture_output=True, text=True, timeout=80,
        )
        log = (tmp / "sim.log").read_text() + result.stderr
        if expected:
            ok = result.returncode != 0 and "gcode.CommandError: " + expected in log
        else:
            ok = result.returncode == 0 and len(re.findall("^PASS tool ", log, re.M)) == 11
        if not ok:
            raise RuntimeError(name + "\n" + log[-1600:])
        print("PASS", name)


def main(klipper):
    home = "G28\nG90\nM83\nG1 X150 Y100 Z10 F1500\n"
    ready = home + "CX_CONFIRM TOOL=-1 CHECKED=YES\n"
    sequence = "".join(f"T{i}\nCHECK_CX T={i}\n" for i in [0, 7, 2, 4, 3, 1, 1, 6, 5, 0])
    for name in ("cold", "queues", "offset"):
        test(klipper, name, ready + sequence + "UNTOOL\nCHECK_CX T=-1")
    for name, cmd, error in [
        ("locked", ready + "T0", "CX36 locked"),
        ("unknown", home + "T0", "CX36 locked"),
        ("range", ready + "CX_CHANGE TOOL=8", "Use T0..T7"),
        ("invalid", ready + "CX_CHANGE TOOL=abc", "Use T0..T7"),
        ("short_travel", ready + "T0", "Check measured dock path and travel limits"),
        ("height", ready + "G1 Z249\nT0", "Insufficient lift"),
        ("unhomed", "CX_CONFIRM TOOL=0 CHECKED=YES", "Home safely"),
        ("transform", ready + "G92 X0\nT0", "Unexpected G92"),
        ("override", ready + "M220 S120\nT1", "Need XYZ homed"),
        ("cold_heat", ready + "CX_HEAT S=205", "Check hot mode"),
    ]:
        test(klipper, name, cmd, error)


if __name__ == "__main__":
    main(Path(sys.argv[1]).resolve())
