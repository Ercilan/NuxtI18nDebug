<script setup lang="ts">
const { t } = useI18n();
const { $i18n } = useNuxtApp();

const switchLanguage = async () => {
  const currentLocale = $i18n.locale.value;
  if (currentLocale === "zh-CN") {
    await $i18n.setLocale("en");
  } else {
    await $i18n.setLocale("zh-CN");
  }
};

const curCookie = useCookie("app-locale");
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <h1>{{ t("site.title") }}</h1>
    <button @click="switchLanguage" class="button">{{ t("site.button") }}</button>

    <p>Change the language to zh-CN as if you were a Chinese user, then click the link that appears below.</p>

    <div>
      Current cookie value: <b>{{ curCookie }}</b>
    </div>

    <div v-if="$i18n.locale.value === 'zh-CN'">
      <p>
      Someone shared a link with you. Click to apply(with query):
      <a target="_blank" href="/share?share=true">/share?share=true</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.button {
  display: inline-block;
  padding: 0.6rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #6b73ff, #000dff);
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15);
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.25);
  background: linear-gradient(135deg, #5a63e0, #000acc);
}

.button:active {
  transform: translateY(0);
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.2);
}
</style>
