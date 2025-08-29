const JellyfinClient = require('./jellyfin-client');
const MSXConverter = require('./msx-converter');
const fs = require('fs');

const jellyfinClient = new JellyfinClient(process.env.JELLYFIN_BASE_URL, process.env.JELLYFIN_API_KEY, process.env.JELLYFIN_USER_ID);
const msxConverter = new MSXConverter(process.env.JELLYFIN_BASE_URL);

let User = {}

exports.refreshContent = async () => {
  console.log('Iniciando atualização de conteúdo...');
  try {
    // Buscando o usuário
    if(!User.Name){
      User = await jellyfinClient.getUser();
    }
  
    // Criando o arquivo start.json
    await genStart();
  
    // Criando o arquivo menu.json
    await genMenu();
  } catch (error) {
    console.error('Erro ao atualizar conteúdo');
    throw error;
  }
}


async function genStart() {
  let version = "1.0.0";
  // Verificando se o arquivo start.json existe
  // se existir, incrementa a versão
  if(fs.existsSync('./msx/start.json')) {
    let startFile = JSON.parse(fs.readFileSync('./msx/start.json', 'utf-8'));
    version = startFile.version || "1.0.0";
    let versionParts = version.split('.').map(num => parseInt(num, 10));
    versionParts[2] += 1;
    version = versionParts.join('.');
  }
  // Adicionando o nome do usuário e versão
  let start = {
    name: User.Name || 'Meu Jellyfin',
    version: version,
    parameter: "menu:http://{SERVER}/msx/menu.json"
  }
  fs.promises.writeFile('./msx/start.json', JSON.stringify(start, null, 2));
}

async function genMenu() {
  const userContent = await getUserContent();
  fs.promises.writeFile('./msx/menu.json', JSON.stringify(userContent, null, 2));
}

async function getUserContent() {
  try {
    console.log(`Buscando conteúdo do usuário ${User.Name}...`);
    let menu = { headline: 'Conteúdos '+ User.Name || "Meus conteudos", menu: [] };
    // Buscar todas as bibliotecas/views do usuário
    const views = await jellyfinClient.getUserViews();
    console.log(`Encontradas ${views.Items.length} bibliotecas`);

    const allContent = {
      movies: [],
      series: [],
      totalItems: 0
    };

    // Processar cada biblioteca
    for (const view of views.Items) {
      // criando o item do menu
      let menuItem = {
        label: view.Name,
        data: {
          type: "pages",
          template: {
            type: "separate",
            layout: "0,0,4,3",
            // layout: "0,0,2,4",
            icon: "msx-white-soft:movie",
            color: "msx-glass"
          },
          items: []
        }
      }

      let ItensMenu = []

      console.log(`Processando biblioteca: ${view.Name}`);

      const items = await jellyfinClient.getUserItems({
        ParentId: view.Id
      });

      for (const item of items.Items) {        
        const msxMovie = msxConverter.convertToMSX(item);
        if(msxMovie.action){
          ItensMenu.push(msxMovie);
        }
      }
      // ordenando os itens do menu por ordem alfabetica
      ItensMenu.sort((a, b) => a.title.localeCompare(b.title));

      menuItem.data.items = ItensMenu;
      menu.menu.push(menuItem);
    }

    console.log(`Conversão concluída: ${views.Items.length} Bibliotecas`);
    return menu;

  } catch (error) {
    console.error('Erro ao processar conteúdo do usuário:', error);
    throw error;
  }
}