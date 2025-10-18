<script setup lang="ts">
import usePosts from '@/composables/posts';

import {onMounted} from "vue";
const {post, getPost, updatePost} = usePosts();

const props = defineProps({
  id: {
    type: String,
    required: true,
  }
})
onMounted( () =>  getPost(props.id) )

const editPost = async () => {
  await updatePost(props.id)
}
</script>

<template>
  <div class="grid grid-cols-3 bg-gray-100 gap-4 mt-2 p-4">
    {{ props }}
    <form class="col-start-2 space-y-6 " @submit.prevent="editPost">
      <div class="space-y-4 rounded-md shadow-sm">
        <div>
          <div class="mt-2">
            <label for="title" class="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" v-model="post.title"
                   class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1
                 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset
                 focus:ring-indigo-200 sm:text-sm sm:leading-6 focus:ring-opacity-50"
                   placeholder="Title" >
          </div>
        </div>

        <div>
          <div class="mt-2">
            <label for="title" class="block text-sm font-medium text-gray-700">Description</label>
            <!--          {{ form.description}}-->
            <textarea v-model="post.description"
                      class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 focus:border-l-indigo-300
                 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset
                 focus:ring-indigo-200 sm:text-sm sm:leading-6 focus:ring-opacity-50 border-gray-300">

         </textarea>
          </div>
        </div>

        <button class="bg-blue-500 text-white px-4 py-2 rounded font-bold hover:bg-blue-700" type="submit">Submit</button>
      </div>
    </form>

  </div>
</template>

<style scoped>

</style>