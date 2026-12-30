<script setup>
import { ref } from 'vue';

// Night (black) / Light (white) theme toggle
const isDark = ref(true);

// Form fields for adding a new story or ancient joke
const title = ref('');
const category = ref('Joke');
const era = ref('Ancient / Modern');
const origin = ref('World');
const content = ref('');
const status = ref('');

// Sends the new story to the PHP submission endpoint (falls back to friendly note)
async function submitStory() {
  if (!title.value.trim() || !content.value.trim()) {
    status.value = 'Please fill in both the title and the story.';
    return;
  }

  try {
    const res = await fetch('http://localhost:8080/submit_story.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title.value,
        category: category.value,
        era: era.value,
        origin: origin.value,
        content: content.value,
      }),
    });
    const data = await res.json();
    status.value = data.message || 'Story submitted!';
    if (res.ok) {
      title.value = '';
      content.value = '';
    }
  } catch {
    status.value = 'PHP server offline — preview looks great! Start PHP to save it.';
  }
}
</script>

<template>
  <div :class="['studio', { dark: isDark }]">
    <div class="container">
      <!-- Top bar with title and Night/Light toggle -->
      <div class="header">
        <h1>Laugh Tales — Vue Creator Studio</h1>
        <button @click="isDark = !isDark">
          {{ isDark ? '☀ Light' : '☾ Night' }}
        </button>
      </div>

      <!-- Story submission form -->
      <form @submit.prevent="submitStory">
        <input v-model="title" placeholder="Story title" />
        <select v-model="category">
          <option>Joke</option>
          <option>Funny Story</option>
          <option>Myth</option>
          <option>Legend</option>
          <option>Mystery</option>
          <option>Fact</option>
          <option>Traditional Tale</option>
          <option>Discovery</option>
        </select>
        <input v-model="era" placeholder="Era (e.g. 1900 BCE, 1932 CE)" />
        <input v-model="origin" placeholder="Country or Civilization" />
        <textarea v-model="content" rows="4" placeholder="Write the story here..." />
        <button type="submit">Submit Free Story</button>
      </form>

      <p v-if="status">{{ status }}</p>

      <!-- Live preview card as you type -->
      <div v-if="title || content" class="card">
        <small>{{ category }} • {{ era }} • {{ origin }}</small>
        <h3>{{ title || 'Story Preview Title' }}</h3>
        <p>{{ content || 'Your story preview appears here...' }}</p>
      </div>

      <footer>KEJJO2026</footer>
    </div>
  </div>
</template>