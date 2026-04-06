import os
import glob
import re

footer_content = """  <!-- FOOTER -->
  <footer class="footer" aria-label="Rodapé do site">
    <div class="footer-top container">
      <div class="footer-cta">
        <h2 class="footer-cta-heading">Pronto para encontrar <em>seu imóvel?</em></h2>
        <a href="https://wa.me/559591230754" class="btn btn-white" target="_blank" rel="noopener">Falar no WhatsApp</a>
      </div>
      <div class="footer-links-grid">
        <div class="footer-col">
          <p class="footer-col-label">Endereço</p>
          <address>Av. Princesa Isabel, 663<br />Bairro Liberdade<br />Boa Vista - RR<br />CEP: 69309-020</address>
        </div>
        <div class="footer-col">
          <p class="footer-col-label">Contato</p>
          <a href="tel:+559591230754" class="footer-contact-item"><i data-lucide="phone"
              style="width:14px;height:14px;" aria-hidden="true"></i> (95) 9123-0754</a>
          <a href="mailto:juansalesimobiliaria@gmail.com" class="footer-contact-item"><i data-lucide="mail"
              style="width:14px;height:14px;" aria-hidden="true"></i> juansalesimobiliaria@gmail.com</a>
        </div>
        <div class="footer-col">
          <p class="footer-col-label">Redes Sociais</p>
          <div class="footer-socials">
            <a href="https://www.instagram.com/juanricardosales/" class="social-icon" aria-label="Instagram" target="_blank" rel="noopener"><i data-lucide="instagram"
                style="width:16px;height:16px;" aria-hidden="true"></i></a>
            <a href="#" class="social-icon" aria-label="Facebook"><i data-lucide="facebook"
                style="width:16px;height:16px;" aria-hidden="true"></i></a>
            <a href="https://wa.me/559591230754" class="social-icon" aria-label="WhatsApp" target="_blank"
              rel="noopener"><i data-lucide="message-circle" style="width:16px;height:16px;" aria-hidden="true"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <p class="footer-col-label">Links</p>
          <nav class="footer-nav-links" aria-label="Navegação do rodapé">
            <a href="about.html" class="footer-nav-link">Quem Somos</a>
            <a href="comprar.html" class="footer-nav-link">Comprar</a>
            <a href="alugar.html" class="footer-nav-link">Alugar</a>
            <a href="servicos.html" class="footer-nav-link">Serviços</a>
            <a href="contato.html" class="footer-nav-link">Contato</a>
          </nav>
        </div>
      </div>
    </div>
    <div class="footer-wordmark" aria-hidden="true">JUAN SALES</div>
    <div class="footer-bottom container">
      <p>© 2026 Juan Sales Imóveis. CRECI 695/PJ-RR 27ª Região. Todos os direitos reservados.</p>
      <p>Boa Vista, Roraima — Brasil</p>
    </div>
  </footer>"""

def replace_footer(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Replace footer
    new_content = re.sub(r'<!-- FOOTER -->.*?</footer>', footer_content, content, flags=re.DOTALL)
    
    # In alugar.html specifically, we also fix the mobile layout grid manually replacing that exact string block.
    if 'alugar.html' in file_path:
        new_content = re.sub(
            r'<div\s+style="[^"]*margin-top:80px;padding:56px 48px;background:var\(--color-dark-brown\);border-radius:20px;color:var\(--color-white\);[^"]*">\s*<div\s+style="display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;">', 
            '<div class="admin-block">\n          <div class="admin-grid">', 
            new_content, 
            flags=re.DOTALL
        )
        
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(new_content)

files = glob.glob('*.html')
for folder in ['imoveis/venda', 'imoveis/aluguel']:
    files.extend(glob.glob(f'{folder}/*.html'))

for f in files:
    try:
        replace_footer(f)
        print('Updated', f)
    except Exception as e:
        print('Error on', f, str(e))
