import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: '',
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const handleOnChange = (event) => {
        setData(
            event.target.name,
            event.target.type === 'checkbox'
                ? event.target.checked
                : event.target.value
        );
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Iniciar sesión" />

            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
                {/* 🔹 Tarjeta del login */}
                <div className="bg-white shadow-lg rounded-xl w-full max-w-md p-8 border border-gray-200">
                    {/* 🔸 Logo IDESA */}
                    <div className="flex justify-center mb-0.0002">
                        <img src="/logo.png" alt="IDESA Logo" className="h-27 w-auto" />
                    </div>

                    {/* 🔸 Título */}
                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
                        Portal Documentación IDESA
                    </h2>
                    <p className="text-sm text-gray-500 text-center mb-6">
                        Inicia sesión con tu cuenta corporativa
                    </p>

                    {/* 🔸 Estado de sesión */}
                    {status && (
                        <div className="mb-4 font-medium text-sm text-green-600">
                            {status}
                        </div>
                    )}

                    {/* 🔸 Formulario */}
                    <form onSubmit={submit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <InputLabel htmlFor="email" value="Correo institucional" />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="mt-1 block w-full"
                                autoComplete="username"
                                isFocused={true}
                                onChange={handleOnChange}
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        {/* Password */}
                        <div>
                            <InputLabel htmlFor="password" value="Contraseña" />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full"
                                autoComplete="current-password"
                                onChange={handleOnChange}
                            />
                            <InputError message={errors.password} className="mt-2" />
                        </div>

                        {/* Recordarme */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center text-sm text-gray-600">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={handleOnChange}
                                />
                                <span className="ml-2">Recordarme</span>
                            </label>

                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                                >
                                    ¿Olvidaste tu contraseña?
                                </Link>
                            )}
                        </div>

                        {/* Botón */}
                        <PrimaryButton
                            className="w-full justify-center bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition"
                            disabled={processing}
                        >
                            Iniciar sesión
                        </PrimaryButton>
                    </form>

                    {/* 🔸 Registro */}
                    <div className="mt-8 text-center text-sm text-gray-600">
                        ¿No tienes una cuenta?{' '}
                        <a
                            href={route('register')}
                            className="text-orange-600 hover:underline font-medium"
                        >
                            Regístrate aquí
                        </a>
                    </div>
                </div>

                {/* 🔸 Pie de página */}
                <p className="mt-6 text-xs text-gray-500 text-center">
                    © {new Date().getFullYear()} Inmobiliaria del Este — Departamento de TI
                </p>
            </div>
        </GuestLayout>
    );
}
