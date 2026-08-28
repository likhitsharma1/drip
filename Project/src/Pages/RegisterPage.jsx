import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { Auth } from "../Context/AuthContext";

const RegisterPage = () => {
    let navigate = useNavigate();
    let {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();
    const { setregisteredUsers, registeredUsers } = useContext(Auth);

    let formSubmit = (data) => {
        console.log(data)
        let arr = [...registeredUsers, data];
        setregisteredUsers(arr);
        localStorage.setItem('registeredusres', JSON.stringify(arr))
        reset();
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#14121F] px-4">

            {/* Ambient blobs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="animate-blob absolute -right-16 top-10 h-72 w-72 rounded-full bg-[#5B4CFF] opacity-30 blur-3xl" />
                <div className="animate-blob absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#FF3D8A] opacity-30 blur-3xl [animation-delay:2s]" />
                <div className="animate-blob absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-[#C6FF3D] opacity-20 blur-3xl [animation-delay:4s]" />
            </div>

            <div className="relative z-10 w-full max-w-md">

                <h1 className="mb-6 rotate-2 text-center font-display text-2xl font-extrabold text-white">
                    drip<span className="text-[#C6FF3D]">.</span>
                </h1>

                {/* Register Card */}
                <div className="rounded-[28px] border-2 border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-xl">

                    <div className="mb-8 text-center">
                        <h1 className="font-display text-2xl font-bold text-white">Create Account</h1>
                        <p className="mt-2 font-mono-alt text-sm text-white/40">
                            join the club — it's free
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">
                        <div>
                            <label className="mb-2 block font-mono-alt text-xs font-bold uppercase tracking-widest text-white/50">Name</label>
                            <input
                                {...register("name", { required: "name is required" })}
                                type="text"
                                placeholder="Your name"
                                className="w-full rounded-xl border-2 border-white/10 bg-white/[0.04] px-4 py-3
                                text-white placeholder-white/25
                                outline-none transition
                                focus:border-[#C6FF3D]
                                focus:ring-1 focus:ring-[#C6FF3D]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-mono-alt text-xs font-bold uppercase tracking-widest text-white/50">Email</label>
                            <input
                                {...register("email", { required: "required input EMAIL" })}
                                type="email"
                                placeholder="you@example.com"
                                className="w-full rounded-xl border-2 border-white/10 bg-white/[0.04] px-4 py-3
                                text-white placeholder-white/25
                                outline-none transition
                                focus:border-[#C6FF3D]
                                focus:ring-1 focus:ring-[#C6FF3D]"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-mono-alt text-xs font-bold uppercase tracking-widest text-white/50">
                                Password
                            </label>
                            <input
                                {...register("password", { required: "password input EMAIL" })}
                                type="password"
                                placeholder="Create a password"
                                className="w-full rounded-xl border-2 border-white/10 bg-white/[0.04] px-4 py-3
                                text-white placeholder-white/25
                                outline-none transition
                                focus:border-[#C6FF3D]
                                focus:ring-1 focus:ring-[#C6FF3D]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-full border-2 border-[#14121F] bg-gradient-to-r from-[#5B4CFF] to-[#FF3D8A] py-3
                            font-bold text-white
                            transition duration-300
                            hover:shadow-[0_0_25px_rgba(91,76,255,0.5)]
                            active:scale-[0.98]"
                        >
                            Register →
                        </button>
                    </form>

                    <p className="mt-6 text-center font-mono-alt text-sm text-white/40">
                        Already have an account?{" "}
                        <span
                            onClick={() => navigate("/")}
                            className="cursor-pointer font-bold text-[#C6FF3D]
                            transition hover:underline"
                        >
                            Login here
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;