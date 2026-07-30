'use client';

import { FieldValues, Path, UseFormReturn } from "react-hook-form";
import TextTypeInput from "./text-type-input";
import PasswordTypeInput from "./password-type-input";
import TextareaType from "./textarea-type";
import SelectType from "./select-type";

export interface TypeInputProps<T extends FieldValues> {
    form: UseFormReturn<T>;
    name: Path<T>;
    placeholder?: string;
    label?: string;
    type?: string;
    options?: { value: string, option: string }[];
}

export default function TypeInputs<T extends FieldValues>({ form, name, placeholder, label, type, options }: TypeInputProps<T>) {

    const labelText = label || "";
    switch (type) {
        case "text":
            return <TextTypeInput<T> label={labelText} form={form} name={name} placeholder={placeholder} />

        case "password":
            return <PasswordTypeInput<T> label={labelText} form={form} name={name} placeholder={placeholder} />

        case "textarea":
            return <TextareaType<T> label={labelText} form={form} name={name} placeholder={placeholder} />

        case "select":
            return <SelectType<T> label={labelText} form={form} name={name} options={options} />

        case "phone":
        // return <PhoneTypeInput<T> label={labelText} form={form} name={name} />

        case "otp":
        // return <OTPTypeInput<T> form={form} name={name} />

        default:
            return null;
    }

}


