export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("i18n:beforeLocaleSwitch", (switchContext) => {
    if (!switchContext.initialSetup) {
      return;
    }

    window.log = [];
    window.log.push(`switchContext.newLocale: ${switchContext.newLocale}`);
    console.log("switchContext.newLocale", switchContext.newLocale);
    window.log.push(`switchContext.oldLocale: ${switchContext.oldLocale}`);
    console.log("switchContext.oldLocale", switchContext.oldLocale);


    const storedLocale = useCookie("app-locale");
    
    window.log.push(`cookie storedLocale(useCookie): ${storedLocale.value}`);
    console.log("cookie value(useCookie)", storedLocale.value);
    const { $i18n } = useNuxtApp();
    const localeCookie = $i18n.getLocaleCookie();
    window.log.push(`cookie storedLocale(getLocaleCookie): ${localeCookie}`);
    console.log("cookie value(getLocaleCookie)", localeCookie);

  });
});
