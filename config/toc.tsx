type TocPage = {
  title: string;
  href: string;
};

type TocSection = {
  title: string;
  href: string;
  pages?: TocPage[];
};

type TocData = {
  [key: string]: TocSection[];
};

// Your TocData object with the correct types
export const TocData: TocData = {
  introduction: [
    {
      title: 'Welcome to Hyper Local',
      href: '/introduction#welcome-to-pinexio',
      pages: [
        {
          title: 'Why Choose Hyper Local',
          href: '/introduction#why-choose-pinexio',
        },

        {
          title: 'What Makes Hyper Local Special',
          href: '/introduction#what-makes-pinexio-special',
        },
      ],
    },
  ],
  'getting-started/installation': [
    {
      title: 'Steps to install',
      href: '/getting-started/installation',
    },
  ],
  'components/folder-tree': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/folder-tree#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/folder-tree#props',
    },
  ],
  'components/button': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/button#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/button#props',
    },
  ],
  'components/note': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/note#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/note#props',
    },
  ],
  'components/search-button': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/search-button#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/search-button#props',
    },
  ],
  'components/sidebar': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/sidebar#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/sidebar#props',
    },
  ],
  'components/steps': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/steps#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/steps#props',
    },
  ],
  'components/syntax-highlighter': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/syntax-highlighter#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/syntax-highlighter#props',
    },
  ],
  'components/tabs': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/tabs#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/tabs#props',
    },
  ],
  'components/menu': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/menu#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/menu#props',
    },
  ],
  'components/popover': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/popover#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/popover#props',
    },
  ],
  'components/dialog': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/dialog#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/dialog#props',
    },
  ],
  'components/select': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/select#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/select#props',
    },
  ],
  'components/input': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/input#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/input#props',
    },
  ],
  'components/checkbox': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/checkbox#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/checkbox#props',
    },
  ],
  'components/label': [
    {
      title: 'Preview & Code Snippet',
      href: '/components/label#preview-and-code-snippet',
    },
    {
      title: 'Props',
      href: '/components/label#props',
    },
  ],

  'search-bar': [
    {
      title: 'How it works',
      href: '/search-bar#-how-it-works',
    },
    {
      title: 'Key Features',
      href: '/search-bar#-key-features',
    },
    {
      title: 'Customization',
      href: '/search-bar#-customization',
    },
    {
      title: 'Code Snippet: search highlight',
      href: '/search-bar#-code-snippet-search-highlighting',
    },
    {
      title: 'Visual Preview',
      href: '/search-bar#-visual-preview',
    },
    {
      title: 'Why this is cool',
      href: '/search-bar#-why-this-is-cool',
    },
  ],
  'customization/font': [
    {
      title: 'Location of Font Definition',
      href: '/customization/font#location-of-font-definition',
    },
    {
      title: 'Applying Font Globally',
      href: '/customization/font#applying-the-font-globally',
    },
    {
      title: 'Font Size & Config',
      href: '/customization/font#modifying-font-size--tailwind-config',
    },
    {
      title: 'Font Weight',
      href: '/customization/font#customizing-font-weight',
    },
    {
      title: 'Summary',
      href: '/customization/font#summary',
    },
  ],
  'customization/sidebar': [
    {
      title: 'Folder Structure',
      href: '/customization/sidebar#folder-structure',
    },
    {
      title: 'How to make changes',
      href: '/customization/sidebar#editing-sidebar-navigation',
    },
    {
      title: 'Where is Sidebar Renderer?',
      href: '/customization/sidebar#where-is-the-sidebar-rendered',
    },
    {
      title: 'Summary',
      href: '/customization/sidebar#summary',
    },
  ],
  'customization/toc': [
    {
      title: 'Folder Structure',
      href: '/customization/toc#folder-structure',
    },
    {
      title: 'How to make changes',
      href: '/customization/toc#editing-table-of-contents-toc',
    },
    {
      title: 'Where is Toc Renderer?',
      href: '/customization/toc#where-is-the-TOC-rendered',
    },
    {
      title: 'Summary',
      href: '/customization/toc#summary',
    },
  ],
  'customization/seo-and-social-sharing': [
    {
      title: 'Why metadata matters',
      href: '/customization/seo-and-social-sharing#why-metadata-matters',
    },
    {
      title: 'Configuring Metadata',
      href: '/customization/seo-and-social-sharing#configuring-metadata-in-nextjs',
    },
  ],
  'getting-started/quick-start': [
    {
      title: 'Create your MDX file and add metadata',
      href: '/getting-started/quick-start#create-your-mdx-file-and-add-metadata',
    },
    {
      title: 'Start Writing',
      href: '/getting-started/quick-start#start-writing',
    },
  ],
  // Customer Web section (customer-web)
  'customer-web/installation': [
    {
      title: 'Get the tools and source files',
      href: '/customer-web/installation#get-the-tools-and-source-files',
    },
    {
      title: 'Configure your site',
      href: '/customer-web/installation#configure-your-site',
    },
    {
      title: 'Open the storefront',
      href: '/customer-web/installation#open-the-storefront',
    },
  ],
  'plugins/sale-event/backend-installation': [
    {
      title: 'Requirements',
      href: '/plugins/sale-event/backend-installation#requirements',
    },
    {
      title: 'Install and activate',
      href: '/plugins/sale-event/backend-installation#install-and-activate',
    },
    {
      title: 'View plugin details',
      href: '/plugins/sale-event/backend-installation#view-plugin-details',
    },
    {
      title: 'Assign role access',
      href: '/plugins/sale-event/backend-installation#assign-role-access',
    },
    {
      title: 'Verify the installation',
      href: '/plugins/sale-event/backend-installation#verify-the-installation',
    },
  ],
  'plugins/sale-event/scheduled-tasks': [
    {
      title: 'Required tasks',
      href: '/plugins/sale-event/scheduled-tasks#required-tasks',
    },
    {
      title: 'Configure and verify',
      href: '/plugins/sale-event/scheduled-tasks#configure-and-verify',
    },
  ],
  'plugins/sale-event/admin-and-seller-panels': [
    {
      title: 'Admin Panel',
      href: '/plugins/sale-event/admin-and-seller-panels#admin-panel',
      pages: [
        { title: 'Create an event', href: '/plugins/sale-event/admin-and-seller-panels#create-an-event' },
        { title: 'Design the homepage banner', href: '/plugins/sale-event/admin-and-seller-panels#design-the-homepage-banner' },
        { title: 'Design the sale page banner', href: '/plugins/sale-event/admin-and-seller-panels#design-the-sale-page-banner' },
        { title: 'Publish the event', href: '/plugins/sale-event/admin-and-seller-panels#publish-the-event' },
        { title: 'Review the event', href: '/plugins/sale-event/admin-and-seller-panels#review-the-event' },
      ],
    },
    {
      title: 'Seller Panel',
      href: '/plugins/sale-event/admin-and-seller-panels#seller-panel',
      pages: [
        { title: 'Find an open event', href: '/plugins/sale-event/admin-and-seller-panels#find-an-open-event' },
        { title: 'Choose a branch and products', href: '/plugins/sale-event/admin-and-seller-panels#choose-a-branch-and-products' },
        { title: 'Set discounts and submit', href: '/plugins/sale-event/admin-and-seller-panels#set-discounts-and-submit' },
        { title: 'Verify the submission', href: '/plugins/sale-event/admin-and-seller-panels#verify-the-submission' },
      ],
    },
  ],
  'plugins/sale-event/changelog': [
    { title: '1.0.0', href: '/plugins/sale-event/changelog#100' },
  ],
  'plugins/web-installation/cli-installation': [
    {
      title: 'Flash Sales',
      href: '/plugins/web-installation/cli-installation#flash-sales',
    },
    {
      title: 'Install or update',
      href: '/plugins/web-installation/cli-installation#install-or-update',
    },
    {
      title: 'List installed plugins',
      href: '/plugins/web-installation/cli-installation#list-installed-plugins',
    },
    {
      title: 'Remove one plugin',
      href: '/plugins/web-installation/cli-installation#remove-one-plugin',
    },
    {
      title: 'Undo or recover',
      href: '/plugins/web-installation/cli-installation#undo-or-recover',
    },
  ],
  'plugins/web-installation/manual-installation': [
    {
      title: 'Flash Sales',
      href: '/plugins/web-installation/manual-installation#flash-sales',
    },
    {
      title: 'Install or update',
      href: '/plugins/web-installation/manual-installation#install-or-update',
    },
    {
      title: 'List installed plugins',
      href: '/plugins/web-installation/manual-installation#list-installed-plugins',
    },
    {
      title: 'Remove one plugin',
      href: '/plugins/web-installation/manual-installation#remove-one-plugin',
    },
    {
      title: 'Undo or recover',
      href: '/plugins/web-installation/manual-installation#undo-or-recover',
    },
  ],
  'customer-web/deployment': [
    {
      title: 'Static Export',
      href: '/customer-web/deployment#static-export',
      pages: [
        {
          title: 'Automatic upload with FTP',
          href: '/customer-web/deployment#automatic-upload-with-ftp',
        },
        {
          title: 'Manual upload',
          href: '/customer-web/deployment#manual-upload',
        },
      ],
    },
    {
      title: 'Server deployment (SSR)',
      href: '/customer-web/deployment#server-deployment-ssr',
    },
    {
      title: 'After publishing',
      href: '/customer-web/deployment#after-publishing',
    },
  ],
  'customer-web/prerequisites': [
    {
      title: 'Admin Panel setup',
      href: '/customer-web/prerequisites#1-admin-panel-setup',
    },
    {
      title: 'Firebase configuration',
      href: '/customer-web/prerequisites#2-firebase-configuration-through-admin-panel',
    },
    {
      title: 'Push Notifications',
      href: '/customer-web/prerequisites#configuring-push-notifications',
    },
    {
      title: 'Map setup',
      href: '/customer-web/prerequisites#3-map-setup',
    },
    {
      title: 'Final checklist',
      href: '/customer-web/prerequisites#4-final-checklist',
    },
  ],
  'customer-web/theme': [
    {
      title: 'Change branding in the Admin Panel',
      href: '/customer-web/theme#change-branding-in-the-admin-panel',
    },
    {
      title: 'Change defaults in your web project',
      href: '/customer-web/theme#change-defaults-in-your-web-project',
      pages: [
        {
          title: 'Theme configuration file',
          href: '/customer-web/theme#theme-configuration-file',
        },
      ],
    },
    {
      title: 'Review and publish',
      href: '/customer-web/theme#review-and-publish',
    },
  ],
  'plugins/app-installation/cli-installation': [
    {
      title: 'Flash Sale',
      href: '/plugins/app-installation/cli-installation#flash-sale',
    },
    {
      title: 'Install or update',
      href: '/plugins/app-installation/cli-installation#install-or-update',
    },
    {
      title: 'Remove a plugin',
      href: '/plugins/app-installation/cli-installation#remove-a-plugin',
    },
  ],
  'plugins/app-installation/manual-installation': [
    {
      title: 'Place the plugin folder',
      href: '/plugins/app-installation/manual-installation#place-the-plugin-folder',
    },
    {
      title: 'Register the plugin',
      href: '/plugins/app-installation/manual-installation#register-the-plugin',
      pages: [
        {
          title: 'Sync with the host script',
          href: '/plugins/app-installation/manual-installation#sync-with-the-host-script',
        },
        {
          title: 'Register the plugin by hand',
          href: '/plugins/app-installation/manual-installation#register-the-plugin-by-hand',
        },
      ],
    },
    {
      title: 'Verify the installation',
      href: '/plugins/app-installation/manual-installation#verify-the-installation',
    },
  ],
};
