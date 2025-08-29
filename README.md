> Este script em nodejs, converte as bibliotecas do jellyfin para o json no formato do Media Station X, gerando os arquivos start.json e menu.json, com os midias disponiveis no jellyfin, baseado nas permissões do usuário especificado.

## 💻 Pré-requisitos

Antes de começar, verifique se você atendeu aos seguintes requisitos:

- Você instalou a versão mais recente de `NodeJS`
- Você tem uma máquina `<Windows / Linux>`

## 🚀 Instalando Jellyfin 2 MSX

Para instalar o Jellyfin 2 MSX, siga estas etapas:

Clone o repositorio:

```
https://github.com/gomes98/jellyfin2msx.git
```

Para rodar o projeto junto ao inicio do sistema:

```
npm install -g pm2
```

Dentro da pasta do projeto execute:

```
npm install
```

Crie um arquivo .env dentro da pasta do projeto:

```
HTTP_PORT=3000 //
JELLYFIN_BASE_URL=http://jellyfinIP:8096
JELLYFIN_API_KEY=insertyouripkey
JELLYFIN_USER_ID=getuseridfromjellyfin
```
- HTTP_PORT, porta que sera servido os arquivos para o MSX
- JELLYFIN_BASE_URL, url local do seu jellyfin
- JELLYFIN_API_KEY, dentro das configurações va em api e gere uma nova chave de API
- JELLYFIN_USER_ID, crie um usuario dentro das configurações, clique nele e copie o userId da url

## ☕ Usando Jellyfin 2 MSX

Para usar Jellyfin 2 MSX, siga estas etapas:

```
node index.js
```

Para adicionar o Jellyfin 2 MSX na inicialização do sistema, siga estas etapas:

```
pm2 start index.js --name="jellyfin2msx"
```

Para salvar no pm2, siga estas etapas:

```
pm2 save
pm2 startup
```

Quando for necessario atualizar as bibliotecas, siga estas etapas:
- Abra um navegador e navegue até http://ipdoservidor:HTTP_PORT/refresh

Sera gerado novamente os arquivos json para o MSX