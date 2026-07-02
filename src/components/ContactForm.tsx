import { useState } from "react";

const WEBHOOK_URL =
  "http://localhost:5678/webhook-test/frontend-data";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "",
    acceptedLgpd: false,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError(false);

    if (
      !form.name ||
      !form.email ||
      !form.topic ||
      !form.acceptedLgpd
    ) {
      setError(true);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          topic: form.topic,
          acceptedLgpd: form.acceptedLgpd,
          acceptedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Erro na requisição");
      }

      setSuccess(true);

      setForm({
        name: "",
        email: "",
        topic: "",
        acceptedLgpd: false,
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="w-full h-full flex flex-col justify-center">
        <h2 className="text-3xl font-bold text-center mb-8">
          Receba notícias automatizadas
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-10 rounded-2xl shadow-2xl flex flex-col gap-5 w-full"
        >
          <input
            type="text"
            placeholder="Seu nome"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            className="w-full border p-4 rounded-lg"
            required
          />

          <input
            type="email"
            placeholder="Seu email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full border p-4 rounded-lg"
            required
          />

          <select
            value={form.topic}
            onChange={(e) =>
              setForm({
                ...form,
                topic: e.target.value,
              })
            }
            className="w-full border p-4 rounded-lg"
            required
          >
            <option value="" disabled hidden>
              Escolha um tema
            </option>

            <option value="tech">Tecnologia</option>
            <option value="finance">Finanças</option>
            <option value="ai">Inteligência Artificial</option>
          </select>

          <label className="flex items-start gap-3 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={form.acceptedLgpd}
              onChange={(e) =>
                setForm({
                  ...form,
                  acceptedLgpd: e.target.checked,
                })
              }
              className="mt-1"
              required
            />

            <span>
              Concordo com o tratamento dos meus dados pessoais
              (nome e e-mail) para recebimento da newsletter e
              comunicações relacionadas aos temas selecionados,
              conforme a{" "}
              <button
                type="button"
                onClick={() => setShowPrivacyPolicy(true)}
                className="text-[#F2903B] font-semibold hover:underline"
              >
                Política de Privacidade
              </button>
              .
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className={`bg-black text-white p-4 rounded-lg ${
              loading
                ? "opacity-60 cursor-not-allowed"
                : "hover:opacity-80"
            }`}
          >
            {loading ? "Enviando..." : "Quero receber"}
          </button>

          {success && (
            <p className="text-green-600 text-center">
              Inscrição realizada com sucesso!
            </p>
          )}

          {error && (
            <p className="text-red-600 text-center">
              Preencha todos os campos e aceite os termos para
              continuar.
            </p>
          )}

          <p className="text-xs text-center text-gray-500 mt-2">
            Seus dados serão utilizados exclusivamente para envio
            das newsletters selecionadas. Você poderá cancelar sua
            inscrição a qualquer momento através do link de
            descadastro presente nos e-mails enviados.
          </p>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600 mb-2">
              Já recebe nossas newsletters?
            </p>

            <a
              href="/cancelar-inscricao"
              className="text-[#F2903B] font-semibold hover:underline"
            >
              Cancelar inscrição
            </a>
          </div>
        </form>
      </div>

      {showPrivacyPolicy && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Política de Privacidade
              </h2>

              <button
                type="button"
                onClick={() => setShowPrivacyPolicy(false)}
                className="text-gray-500 hover:text-black text-3xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>
                Coletamos nome, endereço de e-mail e o tema de
                interesse informado voluntariamente pelo usuário.
              </p>

              <p>
                Os dados são utilizados exclusivamente para envio
                de newsletters e conteúdos relacionados aos temas
                escolhidos.
              </p>

              <p>
                Os dados podem ser armazenados em infraestrutura
                Microsoft Azure e processados pelos fluxos de
                automação da plataforma.
              </p>

              <p>
                O usuário poderá cancelar sua inscrição a qualquer
                momento através da opção "Cancelar inscrição"
                disponível na aplicação.
              </p>

              <p>
                Após o cancelamento, o usuário deixará de receber
                novas newsletters automaticamente.
              </p>

              <p>
                O usuário pode solicitar a exclusão definitiva dos
                seus dados pessoais a qualquer momento.
              </p>

              <p>
                Ao realizar o cadastro e aceitar os termos, o
                usuário concorda com o tratamento dos dados para
                as finalidades descritas nesta política.
              </p>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setShowPrivacyPolicy(false)}
                className="bg-[#F2903B] text-white px-6 py-3 rounded-lg hover:opacity-90"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}