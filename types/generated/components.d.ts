import type { Schema, Struct } from '@strapi/strapi';

export interface MortgageBenefit extends Struct.ComponentSchema {
  collectionName: 'components_mortgage_benefits';
  info: {
    description: 'A benefit or feature item';
    displayName: 'Benefit';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MortgageCreditRange extends Struct.ComponentSchema {
  collectionName: 'components_mortgage_credit_ranges';
  info: {
    description: 'Credit score range information';
    displayName: 'Credit Range';
  };
  attributes: {
    color: Schema.Attribute.Enumeration<
      ['green', 'blue', 'yellow', 'orange', 'red']
    > &
      Schema.Attribute.DefaultTo<'blue'>;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    range: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MortgageFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_mortgage_faq_items';
  info: {
    description: 'Frequently asked question and answer';
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MortgageRequirement extends Struct.ComponentSchema {
  collectionName: 'components_mortgage_requirements';
  info: {
    description: 'A requirement or checklist item';
    displayName: 'Requirement';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    isRequired: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MortgageStep extends Struct.ComponentSchema {
  collectionName: 'components_mortgage_steps';
  info: {
    description: 'A step in a process or guide';
    displayName: 'Step';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.String;
    number: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MortgageWarningBox extends Struct.ComponentSchema {
  collectionName: 'components_mortgage_warning_boxes';
  info: {
    description: 'Alert or warning message box';
    displayName: 'Warning Box';
  };
  attributes: {
    message: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<
      ['info', 'warning', 'success', 'error']
    > &
      Schema.Attribute.DefaultTo<'warning'>;
  };
}

export interface SharedComplianceBadge extends Struct.ComponentSchema {
  collectionName: 'components_shared_compliance_badges';
  info: {
    description: 'Licensing and compliance badge with title, description, and icon';
    displayName: 'Compliance Badge';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedDifferentiatorCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_differentiator_cards';
  info: {
    description: 'What makes us different card with title, description, and icon';
    displayName: 'Differentiator Card';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedFaq extends Struct.ComponentSchema {
  collectionName: 'components_shared_faqs';
  info: {
    description: 'Frequently asked question';
    displayName: 'FAQ';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.String;
  };
}

export interface SharedFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_cards';
  info: {
    description: 'Why choose feature card';
    displayName: 'Feature Card';
  };
  attributes: {
    cardDescription: Schema.Attribute.Text;
    cardIcon: Schema.Attribute.String;
    cardTitle: Schema.Attribute.String;
  };
}

export interface SharedMissionVisionCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_mission_vision_cards';
  info: {
    description: 'Mission or Vision card with title, content, and icon';
    displayName: 'Mission Vision Card';
  };
  attributes: {
    content: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedReview extends Struct.ComponentSchema {
  collectionName: 'components_shared_reviews';
  info: {
    description: 'Customer review/testimonial';
    displayName: 'Review';
  };
  attributes: {
    reviewAuthor: Schema.Attribute.String;
    reviewLocation: Schema.Attribute.String;
    reviewRating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
    reviewText: Schema.Attribute.Text;
  };
}

export interface SharedServiceCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_service_cards';
  info: {
    description: 'Service offering card';
    displayName: 'Service Card';
  };
  attributes: {
    serviceDescription: Schema.Attribute.Text;
    serviceFeatures: Schema.Attribute.JSON;
    serviceIcon: Schema.Attribute.String;
    serviceTitle: Schema.Attribute.String;
  };
}

export interface SharedStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_stats';
  info: {
    description: 'Statistics with value and label';
    displayName: 'Stat';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedStepCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_step_cards';
  info: {
    description: 'How it works step card';
    displayName: 'Step Card';
  };
  attributes: {
    stepDescription: Schema.Attribute.Text;
    stepIcon: Schema.Attribute.String;
    stepNumber: Schema.Attribute.Integer;
    stepTitle: Schema.Attribute.String;
  };
}

export interface SharedTeamMember extends Struct.ComponentSchema {
  collectionName: 'components_shared_team_members';
  info: {
    description: 'Leadership team member with name, role, bio, and credentials';
    displayName: 'Team Member';
  };
  attributes: {
    bio: Schema.Attribute.Text;
    credentials: Schema.Attribute.String;
    name: Schema.Attribute.String;
    role: Schema.Attribute.String;
  };
}

export interface SharedTrustBadge extends Struct.ComponentSchema {
  collectionName: 'components_shared_trust_badges';
  info: {
    description: 'Trust badge/certification';
    displayName: 'Trust Badge';
  };
  attributes: {
    badgeIcon: Schema.Attribute.String;
    badgeTitle: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'mortgage.benefit': MortgageBenefit;
      'mortgage.credit-range': MortgageCreditRange;
      'mortgage.faq-item': MortgageFaqItem;
      'mortgage.requirement': MortgageRequirement;
      'mortgage.step': MortgageStep;
      'mortgage.warning-box': MortgageWarningBox;
      'shared.compliance-badge': SharedComplianceBadge;
      'shared.differentiator-card': SharedDifferentiatorCard;
      'shared.faq': SharedFaq;
      'shared.feature-card': SharedFeatureCard;
      'shared.mission-vision-card': SharedMissionVisionCard;
      'shared.review': SharedReview;
      'shared.service-card': SharedServiceCard;
      'shared.stat': SharedStat;
      'shared.step-card': SharedStepCard;
      'shared.team-member': SharedTeamMember;
      'shared.trust-badge': SharedTrustBadge;
    }
  }
}
