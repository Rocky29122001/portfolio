import { FaMoon, FaSun } from "react-icons/fa";
import { setThemeMode, useThemeMode } from "../themeMode";

const ThemeSwitch = () => {
    const isLight = useThemeMode() === "light";

    const toggle = (event) => {
        // keyboard activation has no pointer position, so grow from the switch itself
        const box = event.currentTarget.getBoundingClientRect();
        const x = event.clientX || box.left + box.width / 2;
        const y = event.clientY || box.top + box.height / 2;
        setThemeMode(isLight ? "dark" : "light", x, y);
    };

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isLight}
            aria-label="Light mode"
            title={isLight ? "Switch to dark" : "Switch to light"}
            className="theme-switch"
            onClick={toggle}
        >
            <span className="theme-switch__knob" aria-hidden="true">
                {isLight ? <FaSun /> : <FaMoon />}
            </span>
        </button>
    );
};

export default ThemeSwitch;
