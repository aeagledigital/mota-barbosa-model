
import { LandListing } from '../types';

// Nova imagem solicitada
const defaultLandImage = 'https://sites.diretasistemas.com.br/wp-content/uploads/sites/5/2019/11/11150435/em-breve-1.png';

// Array com 3 imagens iguais conforme solicitado
const galleryImages = [
    defaultLandImage,
    defaultLandImage,
    defaultLandImage
];

export const initialLandListings: LandListing[] = [
  {
    id: 1,
    imageUrl: defaultLandImage,
    title: 'Oportunidade Única: Terreno com Vista para o Rio',
    location: 'Alter do Chão/PA',
    fullAddress: 'Rua da Praia, Alter do Chão, Santarém - PA, 68109-000',
    price: 'R$ 150.000',
    tags: ['Investimento', 'Vista Rio'],
    features: ['15x30m', 'Documentado', 'Acesso Fácil'],
    description: 'Excelente oportunidade para investir ou construir a casa dos seus sonhos! Terreno com 450m², localizado em uma área privilegiada com vista para o rio, em uma região tranquila e em crescimento. Ideal para quem busca paz e contato com a natureza.',
    area: '450m²',
    solarPosition: 'Nascente',
    propertyType: 'Lote/Terreno',
    images: galleryImages,
    code: '7001'
  },
  {
    id: 2,
    imageUrl: defaultLandImage,
    title: 'Seu Refúgio Particular a Passos da Praia',
    location: 'Alter do Chão/PA',
    fullAddress: 'Travessa Copacabana, Alter do Chão, Santarém - PA, 68109-000',
    price: 'R$ 220.000',
    tags: ['Lazer', 'Perto da Praia'],
    features: ['20x40m', 'Pronto para Construir', 'Seguro'],
    description: 'Terreno de 800m² a poucos metros da praia mais cobiçada da região. Perfeito para construir sua casa de veraneio ou uma pousada charmosa. Região segura, com vizinhança estabelecida e acesso a comércios locais.',
    area: '800m²',
    solarPosition: 'Norte',
    propertyType: 'Lote/Terreno',
    images: galleryImages,
    code: '7002'
  },
  {
    id: 3,
    imageUrl: defaultLandImage,
    title: 'Terreno Amplo para Investir ou Construir',
    location: 'Alter do Chão/PA',
    fullAddress: 'Rua do Cajueiro, Alter do Chão, Santarém - PA, 68109-000',
    price: 'R$ 95.000',
    tags: ['Oportunidade', 'Amplo'],
    features: ['25x50m', 'Plano', 'Região em Crescimento'],
    description: 'Amplo terreno de 1250m², totalmente plano, em uma área de grande expansão e valorização. Uma aposta certa para investidores ou para quem deseja construir uma propriedade espaçosa com grande quintal. Documentação em dia.',
    area: '1250m²',
    solarPosition: 'Leste/Norte',
    propertyType: 'Lote/Terreno',
    images: galleryImages,
    code: '7003'
  },
  {
    id: 4,
    imageUrl: defaultLandImage,
    title: 'Terreno Residencial em Loteamento Novo',
    location: 'Alter do Chão/PA',
    fullAddress: 'Avenida São Jorge, Alter do Chão, Santarém - PA, 68109-000',
    price: 'R$ 110.000',
    tags: ['Residencial', 'Novo'],
    features: ['12x30m', 'Infraestrutura Completa', 'Ótima Vizinhança'],
    description: 'Construa sua casa em um loteamento novo com infraestrutura completa: ruas asfaltadas, iluminação pública e saneamento. Terreno de 360m² pronto para construir. Localização ideal para famílias, próximo a escolas e comércios.',
    area: '360m²',
    solarPosition: 'Oeste',
    propertyType: 'Lote Residencial',
    images: galleryImages,
    code: '7004'
  },
  {
    id: 5,
    imageUrl: defaultLandImage,
    title: 'Espaço Perfeito para Comércio Local',
    location: 'Alter do Chão/PA',
    fullAddress: 'Esquina da Rua Lauro Sodré com Travessa dos Tapajós, Alter do Chão, Santarém - PA, 68109-000',
    price: 'R$ 180.000',
    tags: ['Comercial', 'Localização Estratégica'],
    features: ['Esquina', 'Alto Fluxo', 'Excelente Visibilidade'],
    description: 'Terreno comercial de esquina, localizado em avenida de alto fluxo. Ponto estratégico para farmácias, mercados ou pequenas galerias. Excelente visibilidade e fácil acesso para clientes. Invista onde o retorno é garantido.',
    area: '500m²',
    solarPosition: 'Sul/Leste',
    propertyType: 'Lote Comercial',
    images: galleryImages,
    code: '7005'
  },
  {
    id: 6,
    imageUrl: defaultLandImage,
    title: 'Terreno Plano Pronto para Construção',
    location: 'Alter do Chão/PA',
    fullAddress: 'Rua Dom Macedo Costa, Alter do Chão, Santarém - PA, 68109-000',
    price: 'R$ 85.000',
    tags: ['Pronto para Construir', 'Oportunidade'],
    features: ['10x25m', 'Documentação OK', 'Acesso Pavimentado'],
    description: 'Não perca esta chance! Terreno de 250m² com preço de oportunidade, plano e com acesso pavimentado. Documentação 100% regularizada. Ideal para quem quer sair do aluguel e construir a primeira casa.',
    area: '250m²',
    solarPosition: 'Leste',
    propertyType: 'Lote/Terreno',
    images: galleryImages,
    code: '7006'
  }
];
