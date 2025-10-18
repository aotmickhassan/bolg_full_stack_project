import { createRouter, createWebHistory } from "vue-router";
import PostsIndex from "@/components/posts/PostsIndex.vue";
import PostsCreate from "@/components/posts/PostsCreate.vue";
import PostsEdit from "@/components/posts/PostsEdit.vue";

import Example from "@/components/posts/Example.vue";

const routes= [
    {
        path:'/',
        name:"posts.index",
        component: PostsIndex,
        // component: () => import('../components/posts/PostsIndex.vue'),
    },
    {
        path:'/posts/create',
        name:"posts.create",
        component: PostsCreate,
    },
    {
        path:'/posts/:id/edit',
        name:"posts.edit",
        component: PostsEdit,
        props: true,
    },
   ]
export default createRouter({
    history: createWebHistory(),
    routes,
});
