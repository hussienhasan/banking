'use client';

import React from 'react';
import {
    FormControl,
    FormField,
    FormItem,     // 👈 import this
    FormLabel,
    FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Control, FieldPath } from "react-hook-form";
import { z } from "zod";
import { authFormSchema } from "@/lib/utils";

interface CustomInputProps {
    control: Control<z.infer<typeof authFormSchema>>;
    name: FieldPath<z.infer<typeof authFormSchema>>;
    label: string;
    placeholder: string;
}
const formSchema= authFormSchema('sign-up')

function CustomInput({ control, name, label, placeholder }: CustomInputProps) {
    return (
        <FormField
            control={control}
            name={name}
            render={({ field }) => (
                <FormItem>
                    <FormLabel className="form-label">{label}</FormLabel>
                    <FormControl>
                        <Input
                            id={String(name)}                 // optional: explicit id
                            placeholder={placeholder}
                            className="input-class"
                            type={name === 'password' ? 'password' : 'text'}
                            {...field}
                        />
                    </FormControl>
                    <FormMessage className="form-message mt-2" />
                </FormItem>
            )}
        />
    );
}

export default CustomInput;
