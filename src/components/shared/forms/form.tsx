"use client";

import Link from "next/link";
import { FieldValues, Path } from "react-hook-form";
import TypeInputs from "./type-inputs";
import { Button } from "@/components/ui/button";
import { AuthFormProps } from "@/types";


export default function Form<T extends FieldValues>({ title, data, titleBtn, handleSubmit, form, children }: AuthFormProps<T>) {

    return (
        <>
            <form onSubmit={handleSubmit} >
                <div className="flex flex-col gap-6 justify-center items-center w-full ">

                    {data
                        .map(item => (
                            <div key={item.id} className="w-full">
                                <TypeInputs form={form}
                                    type={item.type}
                                    label={item.label}
                                    placeholder={item.placeholder}
                                    options={item.options}
                                    name={item.name as Path<T>} />

                                {(title === "" && item.type === "password") &&
                                    <Link href="/forgot-password" className="flex justify-end text-maroon-700 dark:text-softPink-300 text-sm font-semibold">
                                        Forgot password
                                    </Link>
                                }
                            </div>
                        ))}
                </div>

                {children ? <div className="flex gap-4 mt-10 flex-1">
                    <Button variant="default"
                        isLoading={form.formState.isSubmitting}
                        type="submit" className="w-1/2">{titleBtn}
                    </Button>
                    <div className="w-1/2">
                        {children}
                    </div>
                </div>
                    :
                    <Button
                        isLoading={form.formState.isSubmitting}
                        type="submit" className="w-full mt-6">{titleBtn}
                    </Button>}

            </form>
        </>
    )
}