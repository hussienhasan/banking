'use client';

import React, {useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {z} from 'zod';
import {Button} from '@/components/ui/button';
import {Form} from '@/components/ui/form';
import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import CustomInput from '@/components/CustomInput';
import {authFormSchema} from '@/lib/utils';
import {Loader2} from "lucide-react";
import {useRouter} from "next/navigation";

const AuthForm = ({type}: { type: string }) => {
    const router = useRouter()
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const formSchema = authFormSchema(type);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const onSubmit =  async (data: z.infer<typeof formSchema>) =>{
        setIsLoading(true)
         try {
             //Sign up  using App write
             if(type==='sign-up'){
                 // const newUser = await siginUp(data);
                 // setUser(newUser);

                 const userData = {
                     firstName:data.firstName,
                     lastName:data.lastName,
                 }

             }
             if(type==='sign-in') {
                 const  response =await signIn({
                     email:data . email ,
                     password :data.password ,
                 })
                 if  (response) router.push('/')

             }



         }catch (error){
            console.log(error)

         }finally {
             setIsLoading(false)


         }

    }

    return (
        <section className="auth-form">
            <header className="flex flex-col gap-5 md:gap-8">
                <Link href="/" className="cursor-pointer flex items-center gap-1">
                    <Image src="/icons/logo.svg" width={34} height={34} alt="Horizon logo"/>
                    <p className="text-16 font-normal text-gray-600">Horizon</p>
                </Link>

                <div className="flex flex-col gap-1 md:gap-3">
                    <h1 className="text-24 lg:text-36">
                        {user ? 'Link Account' : type === 'sign-in' ? 'Sign in' : 'Sign up'}
                    </h1>
                    <p>{user ? 'Link your account to get started' : 'Please enter details'}</p>
                </div>
            </header>

            {user ? (
                <div className="flex flex-col gap-4">{/* Plaid link */}</div>
            ) : (
                <div>
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit, (e) => console.log('VALIDATION ERRORS:', e))}
                            className="space-y-8"
                            noValidate
                        >
                            {type === 'sign-up' && (

                                <>
                                    <div className={"flex gap-4"}>
                                        <CustomInput control={form.control} name="firstName" label="First Name"
                                                     placeholder="Enter your First name"/>
                                        <CustomInput control={form.control} name="lastName" label="Last Name"
                                                     placeholder="Enter your Last name"/>
                                    </div>

                                    <CustomInput control={form.control} name="address" label="Address"
                                                 placeholder="ex : NY"/>
                                    <CustomInput control={form.control} name="city" label="City"
                                                 placeholder="Enter Your City "/>
                                    <div className={"flex gap-4"}>
                                        <CustomInput control={form.control} name="state" label="State"
                                                     placeholder="ex : 11101"/>
                                        <CustomInput control={form.control} name="postalCode" label="Postal Code"
                                                     placeholder="Enter your Postal Code"/>
                                    </div>
                                    <div className={"flex gap-4"}>


                                        <CustomInput control={form.control} name="dateOfBirth" label="Date Of birth "
                                                     placeholder="YYYY-MM-DD"/>
                                        <CustomInput control={form.control} name="ssn" label="SSN "
                                                     placeholder="ex : 1234"/>
                                    </div>


                                </>

                            )


                            }
                            <CustomInput control={form.control} name="email" label="Email"
                                         placeholder="Enter your Email"/>
                            <CustomInput control={form.control} name="password" label="Password"
                                         placeholder="Enter your Password"/>
                            <div className={"flex flex-col  gap-4"}>
                                <Button type="submit" className={"form-btn"} disabled={isLoading}>
                                    {isLoading ? (
                                        <>
                                            <Loader2 size={20} className={"animate-spin"}/>  &nbsp;
                                            Loading....
                                        </>

                                    ) : type === "sign-in" ? "Sign in " : 'Sign up'}
                                </Button>
                            </div>
                        </form>
                    </Form>
                    <footer className={"flex  justify-center gap-1"}>
                        <p>
                            {type === "sign-in"
                                ? 'Don\'t have an account ' : "already have an account  "
                            }

                        </p>
                        <Link href={type === 'sign-in' ? "/sign-up" : '/sign-in'} className={"text-blue-600 underline"}>
                            {type === 'sign-in' ? "Sign up " : "Sign in"}

                        </Link>


                    </footer>
                </div>
            )}
        </section>
    );
};

export default AuthForm;
