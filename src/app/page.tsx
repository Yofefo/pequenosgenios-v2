import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PG</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Pequenos Gênios</span>
            </div>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
              Começar Agora
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Desenvolva o{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Potencial
              </span>{" "}
              do Seu Filho
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Método comprovado cientificamente para desenvolver habilidades cognitivas, 
              emocionais e sociais das crianças. Transforme seu filho em um pequeno gênio!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                🚀 Quero Transformar Meu Filho
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300">
                ▶️ Ver Demonstração
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              ✅ Garantia de 30 dias • ✅ Sem compromisso • ✅ Resultados em 7 dias
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Por Que Escolher Pequenos Gênios?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nosso método é baseado em pesquisas científicas e já ajudou mais de 10.000 famílias
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🧠</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Desenvolvimento Cognitivo</h3>
              <p className="text-gray-600">
                Exercícios específicos para melhorar memória, concentração e raciocínio lógico
              </p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">❤️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Inteligência Emocional</h3>
              <p className="text-gray-600">
                Técnicas para desenvolver autoconfiança, empatia e controle emocional
              </p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-50 to-green-100">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🌟</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Resultados Rápidos</h3>
              <p className="text-gray-600">
                Veja mudanças positivas em apenas 7 dias com nosso método comprovado
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              O Que Os Pais Estão Dizendo
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-blue-600 font-semibold">M</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Maria Silva</h4>
                  <p className="text-sm text-gray-600">Mãe do João, 6 anos</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Em apenas 2 semanas, meu filho melhorou drasticamente na escola. 
                Ele agora consegue se concentrar por muito mais tempo!"
              </p>
              <div className="flex text-yellow-400 mt-3">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-purple-600 font-semibold">A</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Ana Costa</h4>
                  <p className="text-sm text-gray-600">Mãe da Sofia, 5 anos</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "O método é incrível! Minha filha desenvolveu uma confiança que nunca vi antes. 
                Recomendo para todas as mães!"
              </p>
              <div className="flex text-yellow-400 mt-3">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-green-600 font-semibold">C</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Carlos Santos</h4>
                  <p className="text-sm text-gray-600">Pai do Pedro, 7 anos</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "Vale cada centavo! Meu filho agora é mais independente e responsável. 
                Mudou completamente nossa rotina familiar."
              </p>
              <div className="flex text-yellow-400 mt-3">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Pronto Para Transformar Seu Filho?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Junte-se a mais de 10.000 famílias que já transformaram a vida de seus filhos
          </p>
          <div className="bg-white rounded-2xl p-8 max-w-md mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                De <span className="line-through text-gray-400">R$ 297</span>
              </div>
              <div className="text-4xl font-bold text-green-600 mb-4">
                R$ 97
              </div>
              <p className="text-gray-600 mb-6">Pagamento único • Acesso vitalício</p>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                🎯 Quero Começar Agora
              </button>
              <p className="text-sm text-gray-500 mt-4">
                ✅ Garantia de 30 dias • ✅ Suporte completo • ✅ Acesso imediato
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PG</span>
              </div>
              <span className="text-xl font-bold">Pequenos Gênios</span>
            </div>
            <p className="text-gray-400 mb-4">
              Desenvolvendo o potencial das crianças desde 2020
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}