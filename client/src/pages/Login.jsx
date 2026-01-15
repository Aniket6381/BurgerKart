import React from "react";

const Login = () => {
    return (
        <section className="">
            <div className="relative bg-[url('/images/Login-Banner-1.png')] min-h-[500px] bg-cover bg-no-repeat bg-center py-20 px-20 z-0">
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative text-white text-[100px] mt-20 tracking-wide" style={{ fontFamily: "Montserrat-ExtraBold" }}>LOGIN</div>
            </div>
            <div className="grid grid-cols-3 items-center justify-center px-20">
                <div className="relative bg-[url('/images/login-form-2.png')] h-auto bg-cover bg-no-repeat bg-center py-20 px-20 z-0">
                </div>
                <div className="bg-white shadow-xl rounded-2xl h-full">
                    <div className="flex justify-center items-center max-h-[150px]">
                        <img src="/images/logo-new.png" alt="Logo" className="object-cover h-[150px]" />
                    </div>
                    <div className="text-3xl text-amber-400 font-bold text-center">Welcome Back to BurgerKart!</div>
                    <div className="">
                        <div className="">
                            <label></label>
                        </div>
                    </div>

                </div>
                <div className="relative bg-[url('/images/login-form-1.png')] h-auto bg-cover bg-no-repeat bg-center py-20 px-20 z-0">
                </div>
            </div>
        </section>
    )
}

export default Login