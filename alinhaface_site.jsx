export default function AlinhaFace() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const phone = e.target.phone.value;
    const city = e.target.city.value;
    const message = e.target.message.value;
    const whatsappMessage = `Olá! Sou ${name}, de ${city}. Meu telefone é ${phone}. Gostaria de agendar uma avaliação sobre ${message}.`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/5511990167084?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Header */}
      <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-green-700">AlinhaFace</h1>
          <a
            href="https://wa.me/5511990167084"
            target="_blank"
            className="bg-green-600 text-white px-5 py-2 rounded-full shadow-md hover:bg-green-700 transition"
          >
            Fale pelo WhatsApp
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 pb-20 bg-gradient-to-b from-green-50 to-white text-center">
        <h2 className="text-4xl font-bold mb-4 text-green-800">
          Seu rosto em equilíbrio, sua vida em harmonia.
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Especialistas em Cirurgia Ortognática e Tratamentos de ATM em São Paulo, Taubaté, Porto Alegre e Sorocaba.
        </p>
        <a
          href="https://wa.me/5511990167084"
          target="_blank"
          className="bg-green-600 text-white px-6 py-3 rounded-full text-lg hover:bg-green-700 transition"
        >
          Agendar Avaliação pelo WhatsApp
        </a>

        {/* Formulário de Agendamento */}
        <div className="max-w-md mx-auto mt-10 bg-white rounded-2xl shadow-lg p-6 border">
          <h3 className="text-2xl font-semibold text-green-700 mb-4">Agende sua Avaliação</h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input name="name" type="text" placeholder="Nome completo" required className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500" />
            <input name="phone" type="tel" placeholder="Telefone / WhatsApp" required className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500" />
            <input name="city" type="text" placeholder="Cidade" required className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500" />
            <textarea name="message" placeholder="Descreva seu caso (opcional)" rows="3" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
            <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
              Enviar Solicitação
            </button>
          </form>
        </div>
      </section>

      {/* Serviços */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-semibold mb-3 text-green-700">Cirurgia Ortognática</h3>
          <p className="text-gray-700 mb-4">
            Corrige o posicionamento dos ossos da face, devolvendo harmonia, função e autoestima. Indicado para quem
            sofre com mordida desalinhada, apneia do sono ou assimetrias faciais.
          </p>
          <a
            href="https://wa.me/5511990167084"
            target="_blank"
            className="text-green-600 font-semibold hover:underline"
          >
            Saiba se você tem indicação →
          </a>
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-3 text-green-700">Tratamento de ATM</h3>
          <p className="text-gray-700 mb-4">
            Dores na mandíbula, estalos ou travamentos? Tratamos disfunções da ATM com abordagens clínicas e cirúrgicas
            modernas, devolvendo conforto e movimento natural.
          </p>
          <a
            href="https://wa.me/5511990167084"
            target="_blank"
            className="text-green-600 font-semibold hover:underline"
          >
            Converse com nossa equipe →
          </a>
        </div>
      </section>

      {/* Sobre nós */}
      <section className="bg-green-50 py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-semibold mb-4 text-green-800">Sobre o AlinhaFace</h3>
          <p className="text-gray-700 text-lg mb-6">
            O AlinhaFace conecta pacientes a cirurgiões especializados em ortognática e ATM, oferecendo um atendimento
            humanizado, seguro e transparente em todas as etapas do tratamento.
          </p>
          <p className="text-gray-600">
            Atendimentos presenciais e online em São Paulo, Taubaté, Porto Alegre e Sorocaba.
          </p>
        </div>
      </section>

      {/* Blog */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-semibold mb-8 text-green-800 text-center">Conteúdo Educativo</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {["Como saber se preciso de cirurgia ortognática?", "Dor na ATM: quando é hora de procurar ajuda?", "Recuperação após cirurgia ortognática: o que esperar"].map((title, i) => (
            <div key={i} className="border rounded-2xl p-6 shadow-sm hover:shadow-md transition bg-white">
              <h4 className="text-xl font-semibold text-green-700 mb-3">{title}</h4>
              <p className="text-gray-600 mb-4">Leia explicações simples e orientações feitas para quem busca entender melhor seu caso.</p>
              <a href="#" className="text-green-600 font-semibold hover:underline">Ler mais →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white py-10 text-center">
        <p className="mb-2 font-semibold text-lg">AlinhaFace</p>
        <p className="text-sm text-green-100">Seu rosto em equilíbrio, sua vida em harmonia.</p>
        <p className="text-sm mt-4">© {new Date().getFullYear()} AlinhaFace. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
