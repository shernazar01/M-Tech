import React from "react";
import { ExternalLink, MapPin, Phone } from "lucide-react";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Jarqo%27rgon+Dehqon+bozori+Surxondaryo";

export default function Branches() {
  return (
    <section className="branches section-pad" id="branches">
      <div className="branches-heading">
        <span className="eyebrow dark-eyebrow">
          <span className="eyebrow-dot" />
          M-TECH MANZILLARI
        </span>
        <h2>
          Bizning <span>filiallarimiz</span>
        </h2>
        <p>
          Sizga yaqin M-TECH do‘konini toping. Hozircha manzili tasdiqlangan
          filial xaritada ko‘rsatilgan.
        </p>
      </div>

      <div className="branches-layout">
        <div className="branch-list">
          <article className="branch-card branch-card-active">
            <div className="branch-card-top">
              <h3>M-TECH Jarqo‘rg‘on</h3>
              <span className="branch-status">Filial</span>
            </div>

            <p className="branch-address">
              <MapPin size={17} />
              <span>Jarqo‘rg‘on Dehqon bozori ro‘parasida.</span>
            </p>

            <a className="branch-phone" href="tel:+998944400061">
              <Phone size={16} />
              +998 94 440 00 61
            </a>

            <a
              className="branch-map-link"
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
            >
              Xaritada ochish <ExternalLink size={15} />
            </a>
          </article>

          <div className="branch-coming-soon">
            <strong>Boshqa filiallar</strong>
            M-TECH’ning Surxondaryodagi boshqa filiallari ham mavjud.
            Ularning aniq manzillari tasdiqlanmagani uchun hozircha taxminiy
            joylashuv kiritilmadi.
          </div>
        </div>

        <div className="branch-map">
          <iframe
            title="M-TECH Jarqo‘rg‘on filiali xaritasi"
            src="https://www.google.com/maps?q=Jarqo%27rgon%20Dehqon%20bozori%20Surxondaryo&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="branch-map-caption">
            <strong>M-TECH Jarqo‘rg‘on</strong>
            <br />
            Dehqon bozori ro‘parasida
          </div>
        </div>
      </div>
    </section>
  );
}
