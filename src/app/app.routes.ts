import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ServicesComponent } from './services/services.component';
import { SoftwareDevelopmentComponent } from './services/software-development/software-development.component';
import { WebDevelopmentComponent } from './services/web-development/web-development.component';
import { UiUxDesignComponent } from './services/ui-ux-design/ui-ux-design.component';
import { QualityAsuranceComponent } from './services/quality-asurance/quality-asurance.component';
import { MachineLearningComponent } from './services/machine-learning/machine-learning.component';
import { DevopsServicesComponent } from './services/devops-services/devops-services.component';
import { ItConsultingComponent } from './services/it-consulting/it-consulting.component';
import { IndustriesComponent } from './industries/industries.component';
import { TechnologiesComponent } from './technologies/technologies.component';
import { ContactComponent } from './contact/contact.component';
import { CareerComponent } from './career/career.component';
import { BlogComponent } from './blog/blog.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { HealthcareComponent } from './industries/healthcare/healthcare.component';
import { FinanceComponent } from './industries/finance/finance.component';
import { RetailEcommerceComponent } from './industries/retail-ecommerce/retail-ecommerce.component';
import { LogisticsComponent } from './industries/logistics/logistics.component';
import { RealEstateComponent } from './industries/real-estate/real-estate.component';
import { TravelHospitalityComponent } from './industries/travel-hospitality/travel-hospitality.component';
import { ManufacturingComponent } from './industries/manufacturing/manufacturing.component';
import { EnergyComponent } from './industries/energy/energy.component';
import { AgricultureComponent } from './industries/agriculture/agriculture.component';
import { EducationComponent } from './industries/education/education.component';
import { CloudComputingComponent } from './services/cloud-computing/cloud-computing.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactComponent },

  // Industries with child routes
  {
    path: 'industries',
    component: IndustriesComponent,
    children: [
      { path: 'healthcare', component: HealthcareComponent },
      { path: 'finance', component: FinanceComponent },
      { path: 'retail-ecommerce', component: RetailEcommerceComponent },
      { path: 'education', component: EducationComponent },
      { path: 'agriculture', component: AgricultureComponent },
      { path: 'logistics', component: LogisticsComponent },
      { path: 'real-estate', component: RealEstateComponent },
      { path: 'manufacturing', component: ManufacturingComponent },
      { path: 'travel-hospitality', component: TravelHospitalityComponent },
      { path: 'energy', component: EnergyComponent },
      { path: '', redirectTo: 'healthcare', pathMatch: 'full' }, // default child
    ],
  },

  // Technologies
  { path: 'technologies', component: TechnologiesComponent },

  // Services with child routes
  {
    path: 'services',
    component: ServicesComponent,
    children: [
      { path: 'it-consulting', component: ItConsultingComponent },
      { path: 'software-development', component: SoftwareDevelopmentComponent },
      { path: 'web-development', component: WebDevelopmentComponent },
      { path: 'ui-ux-design', component: UiUxDesignComponent },
      { path: 'quality-assurance', component: QualityAsuranceComponent },
      {
        path: 'machine-learning-ai-data-science-big-data',
        component: MachineLearningComponent,
      },
      { path: 'devops-services', component: DevopsServicesComponent },
      { path: 'cloud-computing', component: CloudComputingComponent },
      { path: '', redirectTo: 'it-consulting', pathMatch: 'full' }, // default child
    ],
  },

  { path: 'career', component: CareerComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'about-us', component: AboutUsComponent },

  // Wildcard route
  { path: '**', redirectTo: '' },
];
