import { FieldValues } from "react-hook-form";
import { TypeInputProps } from "./type-inputs";
import { Label } from "@/components/ui/label";
import FormController from "./form-controller";
import FieldError from "./field-error";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function SelectType<T extends FieldValues>({
    label,
    form,
    name,
    placeholder = "Select an option",
    options,
}: TypeInputProps<T>) {
    return (
        <div className="w-full flex flex-col gap-2">
            {label && <Label>{label}</Label>}
            <FormController form={form} name={name}>
                {(field) => (
                    <Select
                        value={field.value ?? ""}
                        onValueChange={(val) => {
                            field.onChange(val);
                        }}
                    >
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>

                        <SelectContent className="bg-sidebar">
                            {options?.map((option) => (
                                <SelectItem key={String(option.value)} value={String(option.value)}>
                                    {option?.option}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
            </FormController>
            <FieldError form={form} name={name} />
        </div>
    );
}