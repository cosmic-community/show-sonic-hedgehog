export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  created_at?: string
  modified_at?: string
  published_at?: string | null
}

export interface Character extends CosmicObject {
  type: 'characters'
  metadata: {
    franchise?: string
    signature_color?: string
    power_up_form?: string
    signature_move?: string
    bio?: string
    portrait?: CosmicImage | null
  }
}

export interface Battle extends CosmicObject {
  type: 'battles'
  metadata: {
    arena?: string
    summary?: string
    combatants?: Character[] | string[]
    winner?: Character | string | null
    cover_image?: CosmicImage | null
  }
}

export interface Scene extends CosmicObject {
  type: 'scenes'
  metadata: {
    battle?: Battle | string | null
    scene_number?: number | string
    scene_type?: string
    characters_in_scene?: Character[] | string[]
    action?: string
    dialogue?: string
    scene_image?: CosmicImage | null
  }
}