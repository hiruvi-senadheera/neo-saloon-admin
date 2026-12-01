"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function LoginPage() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    function handleLogin(){

    }

 
    return (

        <div className="flex justify-center items-center h-screen bg-gray-100 px-4">
            <Card className="w-full max-w-md p-6 shadow-lg">
                <CardHeader>
                    <CardTitle className="text-center text-2xl font-bold">Saloon Neo</CardTitle>
                    <CardDescription className="text-center text-gray-500">Login to your admin dashboard</CardDescription>
                </CardHeader>
                <CardContent>
                    <div>
                        <Label className = "mb-2">Email</Label>
                        <Input
                         value={email}
                         onChange={(e) => setEmail(e.target.value)}
                         type="email" placeholder="Enter your email" />
                        <Label className = "my-2">Password</Label>
                        <Input
                         value={password}
                         onChange={(e) => setPassword(e.target.value)}
                         type="password" placeholder="Enter your password" />
                        <Button className="w-full mt-4" onClick={()=>{alert(email+" "+password)}}>Login</Button>
                    </div>
                </CardContent>
                <CardFooter>
                  
                </CardFooter>
            </Card>
        </div>

    )

}