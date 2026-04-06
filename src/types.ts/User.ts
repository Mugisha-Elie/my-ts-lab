export interface UserCardProps{
    name: string;
    age: number;
    isPremium: boolean
    bio?: string;
    status : "online" | "offline" | "away"
    skills: string[];
    socials: UserSocials
}

export interface UserSocials{
    twitter: string;
    github: string;
}

export interface UserData{
    id:  number;
    username: string;
}

export interface ActionButtonProps{
    label: string;
    variant: "primary" | "secondary" | "danger";
    onClick: () => void;
}

export interface ScoreManager{
    onUpdate: (newScore: number) => void
}

export interface GlassCardProps{
    title: string;
    children: React.ReactNode;
    
}