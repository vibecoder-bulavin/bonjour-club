class BonjourHeader extends HTMLElement {
 connectedCallback() {
  this.innerHTML='<header class="top"><a class="brand" href="/quiz/"><span class="mark">B</span><span>Bonjour Club</span></a><a class="back" href="/">← Français avec Vlada</a></header>';
 }
}
class BonjourFooter extends HTMLElement {
 connectedCallback() {
  this.innerHTML='<p class="footnote">© 2026 Français avec Vlada · Bonjour Club</p>';
 }
}
if(!customElements.get('bonjour-header'))customElements.define('bonjour-header',BonjourHeader);
if(!customElements.get('bonjour-footer'))customElements.define('bonjour-footer',BonjourFooter);
