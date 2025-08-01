# Fontes Configuradas no Projeto

Este projeto está configurado com as seguintes fontes do Google Fonts:

## Fontes Disponíveis

### 1. Roboto
- **Classe CSS**: `font-roboto`
- **Pesos**: 100, 300, 400, 500, 700, 900
- **Estilos**: Normal e Italic
- **Uso**: Ideal para textos legíveis e interfaces modernas

### 2. DM Sans
- **Classe CSS**: `font-dm-sans`
- **Pesos**: 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000
- **Estilos**: Normal e Italic
- **Uso**: Fonte geométrica elegante e versátil

### 3. Poppins
- **Classe CSS**: `font-poppins`
- **Pesos**: 100, 200, 300, 400, 500, 600, 700, 800, 900
- **Estilos**: Normal e Italic
- **Uso**: Sans-serif geométrica com excelente legibilidade

### 4. Geist Sans (Padrão)
- **Classe CSS**: `font-sans`
- **Uso**: Fonte padrão do sistema

## Como Usar

### Em Componentes React/TSX

```tsx
// Usando Roboto
<h1 className="text-4xl font-bold font-roboto">Título em Roboto</h1>
<p className="text-lg font-roboto">Texto em Roboto</p>

// Usando DM Sans
<h2 className="text-3xl font-semibold font-dm-sans">Título em DM Sans</h2>
<p className="text-lg font-dm-sans">Texto em DM Sans</p>

// Usando Poppins
<h3 className="text-2xl font-medium font-poppins">Título em Poppins</h3>
<p className="text-lg font-poppins">Texto em Poppins</p>

// Usando Geist Sans (padrão)
<h4 className="text-xl font-normal font-sans">Título em Geist Sans</h4>
<p className="text-lg font-sans">Texto em Geist Sans</p>
```

### Combinando com Pesos de Fonte

```tsx
// Roboto com diferentes pesos
<p className="font-roboto font-light">Texto fino (100)</p>
<p className="font-roboto font-normal">Texto normal (400)</p>
<p className="font-roboto font-medium">Texto médio (500)</p>
<p className="font-roboto font-bold">Texto negrito (700)</p>
<p className="font-roboto font-black">Texto extra negrito (900)</p>

// DM Sans com diferentes pesos
<p className="font-dm-sans font-thin">Texto fino (100)</p>
<p className="font-dm-sans font-extralight">Texto extra fino (200)</p>
<p className="font-dm-sans font-light">Texto fino (300)</p>
<p className="font-dm-sans font-normal">Texto normal (400)</p>
<p className="font-dm-sans font-medium">Texto médio (500)</p>
<p className="font-dm-sans font-semibold">Texto semi-negrito (600)</p>
<p className="font-dm-sans font-bold">Texto negrito (700)</p>
<p className="font-dm-sans font-extrabold">Texto extra negrito (800)</p>
<p className="font-dm-sans font-black">Texto extra negrito (900)</p>
```

### Usando Estilos Itálicos

```tsx
// Texto em itálico
<p className="font-roboto italic">Texto em Roboto itálico</p>
<p className="font-dm-sans italic">Texto em DM Sans itálico</p>
<p className="font-poppins italic">Texto em Poppins itálico</p>
```

## Configuração Técnica

As fontes foram configuradas usando o `next/font/google` no arquivo `src/app/layout.tsx` e as variáveis CSS foram definidas no arquivo `src/app/globals.css`.

### Variáveis CSS Disponíveis

```css
--font-roboto: var(--font-roboto);
--font-dm-sans: var(--font-dm-sans);
--font-poppins: var(--font-poppins);
--font-sans: var(--font-geist-sans);
```

## Performance

- As fontes são carregadas de forma otimizada pelo Next.js
- Apenas os pesos e estilos utilizados são baixados
- As fontes são pré-carregadas para melhor performance
- Suporte a fallbacks para melhor experiência do usuário 