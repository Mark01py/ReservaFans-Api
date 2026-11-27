const sqlite3 = require("sqlite3").verbose();

const bancos = [
  {
    nome: "BANCO LOCAL",
    arquivo: "C:/Users/marco/OneDrive/Documentos/reservafans-api/database.sqlite"
  },
  {
    nome: "BANCO RAILWAY",
    arquivo: "C:/Users/marco/OneDrive/Documentos/database-producao-backup.sqlite"
  }
];

function verificar(banco) {
  const db = new sqlite3.Database(banco.arquivo, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
      console.log("\nERRO:", banco.nome, err.message);
      return;
    }

    console.log("\n========== " + banco.nome + " ==========");

    db.all(
      "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
      async (err, tabelas) => {
        if (err) {
          console.log(err.message);
          db.close();
          return;
        }

        console.log("Total de tabelas:", tabelas.length);

        for (const tabela of tabelas) {
          const nome = tabela.name.replace(/"/g, '""');

          await new Promise((resolve) => {
            db.get(`SELECT COUNT(*) AS total FROM "${nome}"`, (erro, resultado) => {
              console.log(tabela.name + ": " + (erro ? erro.message : resultado.total + " registros"));
              resolve();
            });
          });
        }

        db.close();
      }
    );
  });
}

let indice = 0;
function proximo() {
  if (indice >= bancos.length) return;
  verificar(bancos[indice++]);
  setTimeout(proximo, 500);
}
proximo();
