import React from "react"
type ButtonProps = {
    className: string
    onClick: React.MouseEventHandler<HTMLButtonElement>
}
export default function Button({ className, onClick }: ButtonProps) {
    return (
        <button
            className={`${className} button racking-wider cursor-pointer tracking-widest transition hover:scale-110 md:w-50 md:text-xl md:font-semibold`}
            onClick={onClick}
        >
            Login
        </button>
    )
}
