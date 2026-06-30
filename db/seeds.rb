# Criar produtos apenas se o banco de dados estiver vazio
if Product.none?
  puts "Banco de dados de produtos vazio. Inicializando produtos padrão..."

products_data = [
  {
    name: "Vestido Crochê Diana",
    description: "Maravilhoso vestido longo feito 100% à mão com padrões florais vazados e caimento impecável. Acompanha forro removível.",
    price: 289.90,
    category: "Crochê",
    image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
    active: true
  },
  {
    name: "Top Cropped Pérola",
    description: "Top frente única confeccionado em tricô com textura delicada de mini pérolas e amarração ajustável nas costas.",
    price: 89.90,
    category: "Tops",
    image_url: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80",
    active: true
  },
  {
    name: "Vestido Satin Florence",
    description: "Vestido midi de cetim premium com caimento fluido, alças finas reguláveis e decote suave nas costas. Ideal para ocasiões especiais.",
    price: 349.00,
    category: "Vestidos",
    image_url: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=800&auto=format&fit=crop&q=80",
    active: true
  },
  {
    name: "Conjunto Crochê Sunset",
    description: "Conjunto cropped e saia midi combinando em crochê artesanal, nas cores do entardecer. Perfeito para dias ensolarados e praia.",
    price: 199.90,
    category: "Crochê",
    image_url: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800&auto=format&fit=crop&q=80",
    active: true
  },
  {
    name: "Blusa Corselet Celine",
    description: "Top estilo corselet estruturado com barbatanas flexíveis, tecido de alfaiataria premium e fechamento por zíper invisível.",
    price: 129.90,
    category: "Tops",
    image_url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80",
    active: true
  },
  {
    name: "Vestido Plissado Aurora",
    description: "Vestido romântico super leve, saia midi plissada, mangas bufantes transparentes e cintura marcada. Uma peça mágica.",
    price: 259.00,
    category: "Vestidos",
    image_url: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format&fit=crop&q=80",
    active: true
  }
]

  puts "Criando novos produtos..."
  products_data.each do |product_attrs|
    Product.create!(product_attrs)
  end

  puts "Produtos padrão criados com sucesso! Total: #{Product.count} produtos."
else
  puts "Produtos já existentes no banco de dados. Pulando criação padrão."
end

# Criar ou atualizar usuário administrador padrão
puts "Criando ou atualizando usuário administrador padrão..."
admin = User.find_or_initialize_by(email: "admin@amoraboutique.com.br")
admin.password = "Amora@Boutique123"
admin.role = "admin"
admin.save!
puts "Usuário administrador criado/atualizado!"
