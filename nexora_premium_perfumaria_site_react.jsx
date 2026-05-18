import React from "react";

export default function NexoraPremium() {
  // Painel administrativo simples
  const adminFeatures = [
    'Cadastro de produtos',
    'Controle de estoque',
    'Gerenciamento de pedidos',
    'Controle de clientes',
    'Integração Asaas',
    'Cupons de desconto',
    'Relatórios de vendas',
    'Banner promocional',
  ];
  const [perfumes, setPerfumes] = React.useState([]);

  const [newProduct, setNewProduct] = React.useState({
    name: "",
    price: "",
    image: "",
    link: "",
    category: "Importados",
  });

  const [logo, setLogo] = React.useState(
    "https://via.placeholder.com/200x80?text=NEXORA+PREMIUM"
  );

  const [banner, setBanner] = React.useState(
    "https://via.placeholder.com/1400x900?text=NEXORA+PREMIUM"
  );

  const [selectedCategory, setSelectedCategory] = React.useState("Todos");

  const [shippingText, setShippingText] = React.useState(
    "Frete grátis acima de R$299 para todo o Brasil."
  );

  const [whatsapp, setWhatsapp] = React.useState("(61) 99171-4440");
  const [email, setEmail] = React.useState("nexoravitrine@gmail.com");
  const [website, setWebsite] = React.useState("www.nexorapremium.com.br");

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image || !newProduct.link) {
      alert("Preencha todos os campos");
      return;
    }

    setPerfumes([...perfumes, newProduct]);

    setNewProduct({
      name: "",
      price: "",
      image: "",
      link: "",
      category: "Importados",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="border-b border-yellow-700/40 sticky top-0 z-50 bg-black/90 backdrop-blur">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="Logo"
              className="h-16 object-contain"
            />

            <div>
              <h1 className="text-3xl font-bold tracking-[4px] text-yellow-500">
                NEXORA PREMIUM
              </h1>
            <p className="text-sm text-gray-400">Perfumaria de Luxo</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wide">
            <a href="#inicio" className="hover:text-yellow-400 transition">
              Início
            </a>
            <a href="#produtos" className="hover:text-yellow-400 transition">
              Produtos
            </a>
            <a href="#sobre" className="hover:text-yellow-400 transition">
              Sobre
            </a>
            <a href="#checkout" className="hover:text-yellow-400 transition">
              Checkout
            </a>
            <a href="#contato" className="hover:text-yellow-400 transition">
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        id="inicio"
        className="relative h-[90vh] flex items-center justify-center overflow-hidden"
      >
        <img
          src={banner}
          alt="Perfume"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight text-yellow-500">
            A Arte da
            <br />
            Perfumaria Premium
          </h2>

          <p className="mt-6 text-lg text-gray-300 leading-relaxed">
            Descubra fragrâncias importadas, árabes e exclusivas que
            transformam sua presença em sofisticação.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#produtos"
              className="bg-yellow-500 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
            >
              Explorar Coleção
            </a>

            <a
              href="#checkout"
              className="border border-yellow-500 text-yellow-500 px-8 py-4 rounded-2xl font-bold hover:bg-yellow-500 hover:text-black transition"
            >
              Comprar Agora
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 border-y border-yellow-700/30 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6 text-center">
          <div className="p-6 rounded-3xl border border-yellow-700/20 bg-black">
            <h3 className="text-xl font-bold text-yellow-500 mb-3">
              Frete Grátis
            </h3>
            <p className="text-gray-400">
              {shippingText}
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-yellow-700/20 bg-black">
            <h3 className="text-xl font-bold text-yellow-500 mb-3">
              Produtos Originais
            </h3>
            <p className="text-gray-400">
              Trabalhamos apenas com perfumes autênticos e importados.
            </p>
          </div>

          <div className="p-6 rounded-3xl border border-yellow-700/20 bg-black">
            <h3 className="text-xl font-bold text-yellow-500 mb-3">
              Checkout Seguro
            </h3>
            <p className="text-gray-400">
              Integração com Asaas, Pix, boleto e cartão.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="produtos" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button
              onClick={() => setSelectedCategory("Todos")}
              className={`px-6 py-3 rounded-2xl font-bold transition ${
                selectedCategory === "Todos"
                  ? "bg-yellow-500 text-black"
                  : "border border-yellow-500 text-yellow-500"
              }`}
            >
              Todos
            </button>

            <button
              onClick={() => {
                setSelectedCategory("Importados");
                setNewProduct({ ...newProduct, category: "Importados" });
                document.getElementById("admin-area")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-6 py-3 rounded-2xl font-bold transition ${
                selectedCategory === "Importados"
                  ? "bg-yellow-500 text-black"
                  : "border border-yellow-500 text-yellow-500"
              }`}
            >
              Importados
            </button>

            <button
              onClick={() => {
                setSelectedCategory("Árabes");
                setNewProduct({ ...newProduct, category: "Árabes" });
                document.getElementById("admin-area")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-6 py-3 rounded-2xl font-bold transition ${
                selectedCategory === "Árabes"
                  ? "bg-yellow-500 text-black"
                  : "border border-yellow-500 text-yellow-500"
              }`}
            >
              Árabes
            </button>

            <button
              onClick={() => {
                setSelectedCategory("Kits");
                setNewProduct({ ...newProduct, category: "Kits" });
                document.getElementById("admin-area")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-6 py-3 rounded-2xl font-bold transition ${
                selectedCategory === "Kits"
                  ? "bg-yellow-500 text-black"
                  : "border border-yellow-500 text-yellow-500"
              }`}
            >
              Kits
            </button>
          </div>

          <h2 className="text-5xl font-bold text-yellow-500">
            Perfumes Exclusivos
          </h2>
          <p className="text-gray-400 mt-4">
            Fragrâncias selecionadas para homens e mulheres sofisticados.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {perfumes
            .filter(
              (perfume) =>
                selectedCategory === "Todos" ||
                perfume.category === selectedCategory
            )
            .map((perfume, index) => (
            <div
              key={index}
              className="bg-zinc-950 rounded-3xl overflow-hidden border border-yellow-700/20 hover:scale-[1.02] transition"
            >
              <img
                src={perfume.image}
                alt={perfume.name}
                className="h-80 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-yellow-500">
                  {perfume.name}
                </h3>

                <p className="text-gray-400 mt-3">
                  Perfume premium de longa duração com projeção intensa.
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {perfume.price}
                  </span>

                  <a
                    href={perfume.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-yellow-500 text-black px-5 py-3 rounded-xl font-bold hover:opacity-90 transition inline-block"
                  >
                    Comprar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Checkout */}
      <section
        id="checkout"
        className="py-24 bg-zinc-950 border-y border-yellow-700/30"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-yellow-500 mb-6">
            Checkout Inteligente
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-12">
            Integração pronta para pagamentos com Asaas, Pix, boleto,
            cartão de crédito e assinatura.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-black p-8 rounded-3xl border border-yellow-700/20">
              <h3 className="text-2xl font-bold text-yellow-500 mb-6">
                Métodos de Pagamento
              </h3>

              <ul className="space-y-4 text-gray-300">
                <li>✔ Pix com desconto</li>
                <li>✔ Cartão de crédito parcelado</li>
                <li>✔ Boleto bancário</li>
                <li>✔ Link de pagamento Asaas</li>
                <li>✔ Cobrança automática</li>
              </ul>
            </div>

            <div className="bg-black p-8 rounded-3xl border border-yellow-700/20">
              <h3 className="text-2xl font-bold text-yellow-500 mb-6">
                Integração API Asaas
              </h3>

              <div className="bg-zinc-900 rounded-2xl p-4 text-sm text-green-400 overflow-auto">
                <pre>{`POST /payments
{
  "billingType": "PIX",
  "value": 289.90,
  "customer": "ID_CLIENTE"
}`}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre" className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://via.placeholder.com/1200x800?text=NEXORA+PREMIUM"
            alt="Luxo"
            className="rounded-3xl border border-yellow-700/20"
          />

          <div>
            <h2 className="text-5xl font-bold text-yellow-500 mb-6">
              Sobre a Nexora Premium
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg">
              A Nexora Premium nasceu para oferecer perfumes sofisticados,
              fragrâncias importadas e experiências luxuosas para clientes
              exigentes.
            </p>

            <p className="text-gray-400 mt-6 leading-relaxed">
              Nossa missão é unir elegância, autenticidade e performance em
              cada fragrância.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contato" className="py-24 bg-zinc-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-yellow-500 mb-6">
            Entre em Contato
          </h2>

          <p className="text-gray-400 mb-10">
            Tire dúvidas e faça pedidos diretamente pelo WhatsApp.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-black p-6 rounded-3xl border border-yellow-700/20">
              <h3 className="text-yellow-500 text-xl font-bold mb-2">
                WhatsApp
              </h3>
              <p className="text-gray-300">{whatsapp}</p>
            </div>

            <div className="bg-black p-6 rounded-3xl border border-yellow-700/20">
              <h3 className="text-yellow-500 text-xl font-bold mb-2">
                E-mail
              </h3>
              <p className="text-gray-300">
                {email}
              </p>
            </div>

            <div className="bg-black p-6 rounded-3xl border border-yellow-700/20">
              <h3 className="text-yellow-500 text-xl font-bold mb-2">
                Site
              </h3>
              <p className="text-gray-300">
                {website}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Panel */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-yellow-500">
            Painel Administrativo
          </h2>
          <p className="text-gray-400 mt-4">
            Controle completo da sua perfumaria online.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {adminFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-zinc-950 border border-yellow-700/20 rounded-3xl p-6 text-center hover:scale-105 transition"
            >
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-yellow-500 font-bold text-lg">
                {feature}
              </h3>
            </div>
          ))}
        </div>

        <div id="admin-area" className="mt-16 bg-zinc-950 border border-yellow-700/20 rounded-3xl p-8 overflow-auto">
          <h3 className="text-3xl font-bold text-yellow-500 mb-6">
            Área Admin Editável
          </h3>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <input
              type="text"
              placeholder="Nome do perfume"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="Preço"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />

            <select
              value={newProduct.category}
              onChange={(e) =>
                setNewProduct({ ...newProduct, category: e.target.value })
              }
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            >
              <option>Importados</option>
              <option>Árabes</option>
              <option>Kits</option>
            </select>

            <input
              type="text"
              placeholder="URL da imagem"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="Link do produto / checkout"
              value={newProduct.link}
              onChange={(e) =>
                setNewProduct({ ...newProduct, link: e.target.value })
              }
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <input
              type="text"
              placeholder="Texto do frete"
              value={shippingText}
              onChange={(e) => setShippingText(e.target.value)}
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />
            <input
              type="text"
              placeholder="URL da Logo"
              value={logo}
              onChange={(e) => setLogo(e.target.value)}
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="URL do Banner/Capa"
              value={banner}
              onChange={(e) => setBanner(e.target.value)}
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="WhatsApp"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />

            <input
              type="text"
              placeholder="Site"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="bg-black border border-yellow-700/30 rounded-xl p-4 text-white"
            />
          </div>

          <button
            onClick={addProduct}
            className="bg-yellow-500 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
          >
            Adicionar Produto
          </button>

          <div className="mt-10 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-yellow-700/30 text-yellow-500">
                  <th className="p-4">Produto</th>
                  <th className="p-4">Preço</th>
                  <th className="p-4">Categoria</th>
                  <th className="p-4">Link</th>
                  <th className="p-4">Imagem</th>
                </tr>
              </thead>

              <tbody>
                {perfumes.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-zinc-800 text-gray-300"
                  >
                    <td className="p-4">{item.name}</td>
                    <td className="p-4">{item.price}</td>
                    <td className="p-4">{item.category}</td>
                    <td className="p-4 truncate max-w-xs text-yellow-500">
                      {item.link}
                    </td>
                    <td className="p-4 truncate max-w-xs">
                      {item.image}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-yellow-700/20 py-8 text-center text-gray-500 text-sm">
        © 2026 NEXORA PREMIUM — Todos os direitos reservados.
      </footer>
    </div>
  );
}
