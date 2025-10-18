<?php

namespace App\Http\Resources;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
//        return parent::toArray($request);
        return [
//            "user"=>User::where("id",1)->get(),
//            "user"=>$request->user()->name,
//            "user"=>$this->user->name,
            "id" => $this->id,
            "title" => $this->title,
            "description"=>$this->description,
            "created_at" => $this->created_at->diffForHumans(),
        ];
    }
}
