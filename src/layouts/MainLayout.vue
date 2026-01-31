<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-white">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
          color="dark"
        />

        <q-toolbar-title>
          <img
            alt="logo"
            src="~assets/logo.png"
            style="
              width: 150px;
              height: 60px;
              padding-top: 10px;
              margin-left: 250px;
            "
          />
          <div
            style="
              font-size: 18px;
              color: black;
              margin-left: 135px;
              padding-bottom: 10px;
            "
          >
            Sistema de Referenciamento Fisioterapêutico
          </div>
        </q-toolbar-title>

        <div style="display: flex; align-items: center; padding-right: 20px">
          <q-btn-dropdown flat dense no-caps size="md" color="accent">
            <template v-slot:label>
              <div style="margin-left: 10px">
                <div style="font-size: 20px; font-weight: bold; color: black">
                  {{ LocalStorage.getItem("@SRF/USER").nome }}
                </div>
                <div style="font-size: 14px; color: black">
                  {{ LocalStorage.getItem("@SRF/USER").especialidade }}
                </div>
              </div>
            </template>

            <q-list>
              <q-item clickable v-ripple @click="logout">
                <q-item-section avatar>
                  <q-icon name="logout" />
                </q-item-section>
                <q-item-section>
                  <q-item-label style="font-size: 18px; font-weight: bold">
                    Logout
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" bordered>
      <q-list>
        <q-item-label header>Essential Links</q-item-label>
        <EssentialLink
          v-for="link in linksList"
          :key="link.title"
          v-bind="link"
        />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from "vue";
import EssentialLink from "components/EssentialLink.vue";
import { LocalStorage } from "quasar";
import { logout } from "src/services/auth";

defineOptions({
  name: "MainLayout",
});

const linksList = [
  {
    title: "Docs",
    caption: "quasar.dev",
    icon: "school",
    link: "https://quasar.dev",
  },
  {
    title: "Github",
    caption: "github.com/quasarframework",
    icon: "code",
    link: "https://github.com/quasarframework",
  },
  {
    title: "Discord Chat Channel",
    caption: "chat.quasar.dev",
    icon: "chat",
    link: "https://chat.quasar.dev",
  },
  {
    title: "Forum",
    caption: "forum.quasar.dev",
    icon: "record_voice_over",
    link: "https://forum.quasar.dev",
  },
  {
    title: "Twitter",
    caption: "@quasarframework",
    icon: "rss_feed",
    link: "https://twitter.quasar.dev",
  },
  {
    title: "Facebook",
    caption: "@QuasarFramework",
    icon: "public",
    link: "https://facebook.quasar.dev",
  },
  {
    title: "Quasar Awesome",
    caption: "Community Quasar projects",
    icon: "favorite",
    link: "https://awesome.quasar.dev",
  },
];

// Estado reativo para o drawer e o menu
const leftDrawerOpen = ref(false);
const menuOpen = ref(false); // Controla se o menu está aberto

// Alternar o drawer
function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

// Função para logout
function handleLogout() {
  logout(); // Chama a função de logout importada
}
</script>
