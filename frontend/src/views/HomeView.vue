<script setup lang="ts"></script>

<template>
  <section class="hero is-primary">
    <div class="hero-body">
      <div class="container">
        <h1 class="title">Warframe Build Planner</h1>
        <p class="subtitle">Create, manage, and share your Warframe builds.</p>
        <RouterLink :to="{ name: 'build-create' }" class="button is-light is-medium">
          Create a build
        </RouterLink>
      </div>
    </div>
  </section>

  <div class="mt-5">
    <h2 class="title is-4">Featured public builds</h2>
    <p class="has-text-grey">Builds will appear here once the feed is connected.</p>
  </div>
</template>
