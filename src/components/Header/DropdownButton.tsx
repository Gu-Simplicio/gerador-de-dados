import { useTheme } from "../../hook/useTheme";

function DropdownButton(props: { theme: string }) {
    const { theme, setTheme } = useTheme();

    return (
        <button onClick={() => setTheme(props.theme as any)}
            className={`
                ${theme == props.theme && 'hidden'}`}> 
            {props.theme} 
        </button>
    )
}

export default DropdownButton;