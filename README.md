# Site F2K

Site institucional da F2K (Fotogravura 2000). Arquivos estáticos: o `index.html` fica na raiz.

Toda alteração enviada para a branch `main` é publicada automaticamente na Hostinger (deploy Git com webhook).

## Publicação

- Domínio: https://f2kclicheria.com.br (Hostinger, integração "Conectado com GitHub", implantação automática na branch `main`, pasta `public_html`).
- Prévia de trabalho: artifact no Claude. Toda mudança aprovada na prévia é enviada para a `main` e entra no ar sozinha.
- Enquanto o site estiver em ajustes, ele fica protegido por senha na Hostinger (Diretórios protegidos por senha → public_html).
