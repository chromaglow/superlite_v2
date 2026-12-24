export type NavBarLink = {
  title: string;
  url: string;
  external?: boolean;
};

export type SocialLink = {
  title: string;
  url: string;
  icon: string;
  external?: boolean;
};

export type Identity = {
  name: string;
  logo: string;
  email: string;
};

export type SEOInfo = {
  title: string;
  description: string;
  image: string;
};

export type HomePageContent = {
  seo: SEOInfo;
  role: string;
  description: string;
  socialLinks: SocialLink[];
  links: {
    title: string;
    url: string;
    external?: boolean;
  }[];
};

export type ResumeItem = {
  title: string;
  company: {
    name: string;
    image?: string;
    bareLogo?: boolean; // the logo is its own tile: no white square, no clipped corners
    url: string;
  };
  date: string;
  description?: string;
};

export type AboutPageContent = {
  seo: SEOInfo;
  subtitle: string;
  about: {
    description: string;
    image_l: {
      url: string;
      alt: string;
    };
    image_r: {
      url: string;
      alt: string;
    };
  };
  work: {
    description: string;
    items: ResumeItem[];
  };
  connect: {
    description: string;
    links: SocialLink[];
  };
};

export type Project = {
  title: string;
  description: string;
  image: string;
  year: string;
  url: string;
};

export type ProjectPageContent = {
  seo: SEOInfo;
  subtitle: string;
  projects: Project[];
};

export type Essay = {
  title: string;
  description: string;
  date: string;
  url: string;
  image: string;
  alt: string;
  credit?: string;
};

export type BlogPageContent = {
  seo: SEOInfo;
  subtitle: string;
  essays: Essay[];
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type WorkWithMePageContent = {
  seo: SEOInfo;
  opening: string[];
  services: ServiceItem[];
  background: string;
  cta: {
    phone: string;
    phoneHref: string;
    label: string;
  };
};
