import { useEffect } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        apellido: '',
        email: '',
        departamento: '',
        cargo: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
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

        if (!data.email.endsWith('@idesa.com.py')) {
            alert('El correo debe ser del dominio @idesa.com.py');
            return;
        }

        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Crear cuenta" />

            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
                {/* 🔸 Tarjeta del registro */}
                <div className="bg-white shadow-lg rounded-xl w-full max-w-lg p-8 border border-gray-200">
                    {/* Logo */}
                    <div className="flex justify-center mb-0.0002">
                        <img src="/logo.png" alt="IDESA Logo" className="h-27 w-auto" />
                    </div>

                    <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
                        Registro de Usuario
                    </h2>
                    <p className="text-sm text-gray-500 text-center mb-6">
                        Crea tu cuenta corporativa en el portal IDESA
                    </p>

                    {/* Formulario */}
                    <form onSubmit={submit} className="space-y-4">
                        {/* Nombre */}
                        <div>
                            <InputLabel htmlFor="name" value="Nombre" />
                            <TextInput
                                id="name"
                                name="name"
                                value={data.name}
                                className="mt-1 block w-full"
                                autoComplete="name"
                                isFocused={true}
                                onChange={handleOnChange}
                                required
                            />
                            <InputError message={errors.name} className="mt-2" />
                        </div>

                        {/* Apellido */}
                        <div>
                            <InputLabel htmlFor="apellido" value="Apellido" />
                            <TextInput
                                id="apellido"
                                name="apellido"
                                value={data.apellido}
                                className="mt-1 block w-full"
                                autoComplete="apellido"
                                onChange={handleOnChange}
                                required
                            />
                            <InputError message={errors.apellido} className="mt-2" />
                        </div>

                        {/* Email */}
                        <div>
                            <InputLabel htmlFor="email" value="Correo institucional" />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="mt-1 block w-full"
                                placeholder="usuario@idesa.com.py"
                                autoComplete="username"
                                onChange={handleOnChange}
                                required
                            />
                            <InputError message={errors.email} className="mt-2" />
                        </div>

                        {/* Departamento */}
                        <div>
                            <InputLabel htmlFor="departamento" value="Departamento" />
                            <TextInput
                                id="departamento"
                                name="departamento"
                                value={data.departamento}
                                className="mt-1 block w-full"
                                onChange={handleOnChange}
                                required
                            />
                            <InputError message={errors.departamento} className="mt-2" />
                        </div>

                        {/* Cargo */}
                        <div>
                            <InputLabel htmlFor="cargo" value="Cargo" />
                            <TextInput
                                id="cargo"
                                name="cargo"
                                value={data.cargo}
                                className="mt-1 block w-full"
                                onChange={handleOnChange}
                                required
                            />
                            <InputError message={errors.cargo} className="mt-2" />
                        </div>

                        {/* Contraseña */}
                        <div>
                            <InputLabel htmlFor="password" value="Contraseña" />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full"
                                autoComplete="new-password"
                                onChange={handleOnChange}
                                required
                            />
                            <InputError message={errors.password} className="mt-2" />
                        </div>

                        {/* Confirmar contraseña */}
                        <div>
                            <InputLabel
                                htmlFor="password_confirmation"
                                value="Confirmar contraseña"
                            />
                            <TextInput
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                className="mt-1 block w-full"
                                autoComplete="new-password"
                                onChange={handleOnChange}
                                required
                            />
                            <InputError
                                message={errors.password_confirmation}
                                className="mt-2"
                            />
                        </div>

                        {/* Botón */}
                        <PrimaryButton
                            className="w-full justify-center bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition"
                            disabled={processing}
                        >
                            Crear cuenta
                        </PrimaryButton>

                        {/* Enlace de login */}
                        <div className="text-center text-sm text-gray-600 mt-6">
                            ¿Ya tienes una cuenta?{' '}
                            <Link
                                href={route('login')}
                                className="text-orange-600 hover:underline font-medium"
                            >
                                Inicia sesión aquí
                            </Link>
                        </div>
                    </form>
                </div>

                {/* Pie de página */}
                <p className="mt-6 text-xs text-gray-500 text-center">
                    © {new Date().getFullYear()} Inmobiliaria del Este — Departamento de TI
                </p>
            </div>
        </GuestLayout>
    );
}
