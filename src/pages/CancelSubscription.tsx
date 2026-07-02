import { useState } from "react";
import { Link } from "react-router-dom";

export default function CancelSubscription() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleCancel = async () => {
    try {
      await fetch(
        "http://localhost:5678/webhook-test/unsubscribe",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        }
      );

      setSuccess(true);
      setEmail("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Cancelar inscrição
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Informe seu e-mail para cancelar o recebimento das
          newsletters.
        </p>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Seu e-mail"
          className="w-full border p-4 rounded-lg mb-4"
        />

        <button
          onClick={handleCancel}
          className="w-full bg-red-600 text-white p-4 rounded-lg hover:bg-red-700 mb-4"
        >
          Cancelar inscrição
        </button>

        {success && (
          <p className="text-green-600 text-center mt-4">
            Inscrição cancelada com sucesso.
          </p>
        )}

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-[#F2903B] font-semibold hover:underline"
          >
            ← Voltar para o início
          </Link>
        </div>
      </div>
    </div>
  );
}