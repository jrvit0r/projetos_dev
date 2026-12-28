# Projetos web

Meus projetos de estudo em desenvolvimento web.

## BarberPro

Protótipo de agendamento para barbearias, com áreas de cliente, barbeiro e administrador. Feito em React e Tailwind CSS. Os dados ficam só no navegador, e o login e o PIX são simulados.

![Painel do administrador](docs/barberpro-admin.png)

```bash
cd BARBERPRO
pnpm install
pnpm dev
```

## Fake Steam

Loja de jogos em PHP e MySQL, feita no curso técnico da Proz Educação. Tem login, carrinho, curtidas, comentários e cadastro de jogos.

![Página inicial da loja](docs/fake-steam.png)

Com PHP 8 e MySQL (o XAMPP traz os dois):

```bash
cd FAKE-STEAM
mysql -u root < bd/estrutura.sql
mysql -u root < bd/dados_exemplo.sql
php -S localhost:8000
```

Abra `http://localhost:8000/login.php` e entre com `visitante` / `visitante123` ou `admin` / `admin123`.

## Outros

- [Super Mario Bros](PROJETO-MARIO): página do filme
- [Cadastro de aluno](FORMULARIO-PROZ): formulário com PHP e MySQL
- Telas de login: [clara](TELA-LOGIN), [escura](MAIN-LOGIN-DARK) e [simples](MAIN-LOGIN)
- Estudos: [cadastro de devs](FORMULARIO), [formulário de cliente](FORMULARIO-TESTE) e [landing page](LANDING-PAGE)

Projetos de estudo, sem vínculo com a Valve ou a Nintendo. Jogos, personagens e marcas pertencem aos seus donos.
