import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.8.0:2',
  releaseNotes: {
    en_US: `Vikunja stops without waiting for a running health check to finish.

When saving custom SMTP settings, the username can no longer be empty. For a relay without authentication, enter any username and leave the password blank.`,
    es_ES: `Vikunja se detiene sin esperar a que termine una comprobación de estado en curso.

Al guardar los ajustes de SMTP personalizados, el nombre de usuario ya no puede estar vacío. Si el servidor de retransmisión no requiere autenticación, introduce cualquier nombre de usuario y deja la contraseña en blanco.`,
    de_DE: `Vikunja wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.

Beim Speichern eigener SMTP-Einstellungen darf der Benutzername nicht mehr leer sein. Für ein Relay ohne Authentifizierung kann ein beliebiger Benutzername verwendet werden; das Passwort bleibt leer.`,
    pl_PL: `Vikunja zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.

Przy zapisywaniu własnych ustawień SMTP nazwa użytkownika nie może już być pusta. W przypadku serwera przekazującego pocztę bez uwierzytelniania wpisz dowolną nazwę użytkownika i pozostaw hasło puste.`,
    fr_FR: `Vikunja s’arrête sans attendre la fin d’une vérification d’état en cours.

Lors de l’enregistrement de paramètres SMTP personnalisés, le nom d’utilisateur ne peut plus être vide. Pour un relais sans authentification, saisissez un nom d’utilisateur quelconque et laissez le mot de passe vide.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
