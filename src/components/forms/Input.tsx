import React from "react"
type InputProps = {
    type: string
    className: string
    label: string
    id: string
    onChange: React.ChangeEventHandler<HTMLInputElement>
    value: string
}
export default function Input({
    type,
    className,
    label,
    id,
    onChange,
    value
}: InputProps) {
    return (
        <fieldset className="flex flex-col gap-2 tracking-widest">
            <label htmlFor={id} className="pl-2">
                {label}
            </label>
            <input
                id={id}
                type={type}
                className={`${className} bg-midground rounded-2xl p-1 pl-3 text-xl md:w-100`}
                placeholder={label}
                onChange={onChange}
                value={value}
            />
        </fieldset>
    )
}
