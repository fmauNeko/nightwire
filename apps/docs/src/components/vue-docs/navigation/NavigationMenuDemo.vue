<script setup lang="ts">
import {
  NwNavigationMenu,
  NwNavigationMenuContent,
  NwNavigationMenuIndicator,
  NwNavigationMenuItem,
  NwNavigationMenuLink,
  NwNavigationMenuList,
  NwNavigationMenuTrigger,
  NwNavigationMenuViewport,
  NwProvider,
} from '@nightwire/vue'
</script>

<template>
  <NwProvider>
    <NwNavigationMenu aria-label="Console sections">
      <NwNavigationMenuList>
        <NwNavigationMenuItem value="network">
          <NwNavigationMenuTrigger>Network</NwNavigationMenuTrigger>
          <NwNavigationMenuContent>
            <NwNavigationMenuLink href="#nwnavigationmenu" active>Relays</NwNavigationMenuLink>
            <NwNavigationMenuLink href="#nwnavigationmenu">Routes</NwNavigationMenuLink>
            <NwNavigationMenuLink href="#nwnavigationmenu">Peering</NwNavigationMenuLink>
          </NwNavigationMenuContent>
        </NwNavigationMenuItem>
        <NwNavigationMenuItem value="security">
          <NwNavigationMenuTrigger>Security</NwNavigationMenuTrigger>
          <NwNavigationMenuContent>
            <NwNavigationMenuLink href="#nwnavigationmenu">Keys</NwNavigationMenuLink>
            <NwNavigationMenuLink href="#nwnavigationmenu">Audit log</NwNavigationMenuLink>
          </NwNavigationMenuContent>
        </NwNavigationMenuItem>
        <NwNavigationMenuIndicator />
      </NwNavigationMenuList>
      <NwNavigationMenuViewport align="start" />
    </NwNavigationMenu>
  </NwProvider>
</template>
