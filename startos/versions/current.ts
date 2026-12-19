import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.9.1:0',
  releaseNotes: {
    en_US: `Updated Vikunja to 2.9.1.

- Security: 26 security fixes
- New: select tasks in the list and table views and edit them in bulk
- New: open a task by its project identifier, such as /tasks/PROJ-12
- New: when STARTTLS is selected for custom SMTP, email is no longer sent unencrypted if the server does not offer it

[Full release notes](https://vikunja.io/changelog/vikunja-2.9.0-was-released/)`,
    es_ES: `Vikunja actualizado a 2.9.1.

- Seguridad: 26 correcciones de seguridad
- Nuevo: selecciona tareas en las vistas de lista y tabla y edítalas en bloque
- Nuevo: abre una tarea por el identificador de su proyecto, como /tasks/PROJ-12
- Nuevo: con STARTTLS seleccionado en el SMTP personalizado, el correo ya no se envía sin cifrar si el servidor no lo ofrece

[Notas de la versión completas](https://vikunja.io/changelog/vikunja-2.9.0-was-released/)`,
    de_DE: `Vikunja auf 2.9.1 aktualisiert.

- Sicherheit: 26 Sicherheitskorrekturen
- Neu: Aufgaben in der Listen- und Tabellenansicht auswählen und gemeinsam bearbeiten
- Neu: eine Aufgabe über die Projektkennung öffnen, etwa /tasks/PROJ-12
- Neu: Ist bei eigenem SMTP STARTTLS ausgewählt, werden E-Mails nicht mehr unverschlüsselt versendet, wenn der Server es nicht anbietet

[Vollständige Versionshinweise](https://vikunja.io/changelog/vikunja-2.9.0-was-released/)`,
    pl_PL: `Zaktualizowano Vikunja do wersji 2.9.1.

- Bezpieczeństwo: 26 poprawek bezpieczeństwa
- Nowość: zaznaczanie zadań w widokach listy i tabeli oraz ich zbiorcza edycja
- Nowość: otwieranie zadania po identyfikatorze projektu, np. /tasks/PROJ-12
- Nowość: gdy we własnym SMTP wybrano STARTTLS, poczta nie jest już wysyłana bez szyfrowania, jeśli serwer go nie oferuje

[Pełne informacje o wydaniu](https://vikunja.io/changelog/vikunja-2.9.0-was-released/)`,
    fr_FR: `Vikunja mis à jour vers la version 2.9.1.

- Sécurité : 26 correctifs de sécurité
- Nouveau : sélection de tâches dans les vues liste et tableau et modification groupée
- Nouveau : ouverture d’une tâche par l’identifiant de son projet, par exemple /tasks/PROJ-12
- Nouveau : lorsque STARTTLS est choisi pour un SMTP personnalisé, les e-mails ne sont plus envoyés en clair si le serveur ne le propose pas

[Notes de version complètes](https://vikunja.io/changelog/vikunja-2.9.0-was-released/)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
