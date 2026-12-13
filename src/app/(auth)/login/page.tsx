"use client"
import Button from "@/components/forms/Button"
import Input from "@/components/forms/Input"

export default function Login() {
    return (
        <form className="-mt-10 flex h-screen flex-col items-center justify-center gap-15">
            <Input
                label="username"
                id="username"
                value=""
                onChange={() => {}}
                type="text"
                className=""
            />

            <Input
                label="password"
                id="password"
                value=""
                onChange={() => {}}
                type="password"
                className=""
            />

            <Button onClick={() => {}} className="" />
        </form>
    )
}
