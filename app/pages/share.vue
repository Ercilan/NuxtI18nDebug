<script setup lang="ts">
const { t } = useI18n();
const route = useRoute();

const share = route.query.share;
const isMoudted = ref(false);
const log = computed(() => {
  if (!isMoudted.value) return "";
  return window.log;
});

onMounted(() => {
  isMoudted.value = true;
});
</script>

<template>
  <div>
    <h1>{{ t("site.title") }}</h1>
    <p>Share: {{ share }}</p>

    <p>The cookie obtained in `i18n:beforeLocaleSwitch`:</p>
    <p v-for="item in log" :key="item">{{ item }}</p>

    <hr></hr>
    <p>What I expect is that we can get the language selected by the user and then prevent nuxt/i18n from forcibly switching to the language in the url</p>
  </div>
</template>
