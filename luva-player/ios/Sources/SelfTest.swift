#if DEBUG
import UIKit

/* Essai automatique (simulateur uniquement) : connexion au faux serveur, puis lecture d'une chaîne et d'un film */
enum SelfTest {
    static func run(_ vc: WebVC, server: String) {
        func at(_ s: Double, _ f: @escaping () -> Void) { DispatchQueue.main.asyncAfter(deadline: .now() + s, execute: f) }
        func log(_ n: String, _ s: String) { vc.web.evaluateJavaScript(s) { r, e in NSLog("LUVATEST %@ %@ %@", n, String(describing: r ?? "nil"), e.map { String(describing: $0) } ?? "") } }
        func stat(_ n: String) { NSLog("LUVATEST %@ %@", n, (vc.presentedViewController as? PlayerVC)?.status ?? "pas de lecteur") }
        at(9) { log("ouvre", "document.querySelector('[data-a=add]').click();1") }
        at(11) { log("connecte", "var t=document.querySelector('#ctx');t.value='Username: moi\\nPassword: bon\\nHost: \(server)';t.dispatchEvent(new Event('input'));1") }
        at(22) { log("accueil", "document.querySelector('#modal').hidden+' | '+[].map.call(document.querySelectorAll('.pt small'),function(e){return e.textContent}).join(' | ')+' | '+(document.querySelector('#xmsg')||{}).textContent") }
        at(24) { log("direct", "document.querySelector('#tabs [data-tab=live]').click();setTimeout(function(){document.querySelector('.crow').click()},900);1") }
        at(40) { stat("direct") }
        at(48) { (vc.presentedViewController as? PlayerVC)?.close() }
        at(51) { log("film", "document.querySelector('#tabs [data-tab=mov]').click();setTimeout(function(){document.querySelector('.grid button,.grid [data-r]').click()},900);setTimeout(function(){var b=[].filter.call(document.querySelectorAll('#modal button'),function(x){return /Regarder|Lire|Lecture|Reprendre/i.test(x.textContent)})[0];b&&b.click()},4000);1") }
        at(70) { stat("film") }
    }
}
#endif
