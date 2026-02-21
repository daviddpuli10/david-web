import {
  createCallerFactory,
  createTRPCRouter,
  baseProcedure,
} from "~/server/trpc/main";
import { submitContactForm } from "~/server/trpc/procedures/submitContactForm";
import { adminLogin } from "~/server/trpc/procedures/adminLogin";
import { adminLogout } from "~/server/trpc/procedures/adminLogout";
import { verifyAdminToken } from "~/server/trpc/procedures/verifyAdminToken";
import { getMinioBaseUrl } from "~/server/trpc/procedures/getMinioBaseUrl";
import { generateUploadUrl } from "~/server/trpc/procedures/generateUploadUrl";
import { createBlogPost } from "~/server/trpc/procedures/createBlogPost";
import { updateBlogPost } from "~/server/trpc/procedures/updateBlogPost";
import { deleteBlogPost } from "~/server/trpc/procedures/deleteBlogPost";
import { getBlogPost } from "~/server/trpc/procedures/getBlogPost";
import { listBlogPosts } from "~/server/trpc/procedures/listBlogPosts";
import { createProject } from "~/server/trpc/procedures/createProject";
import { updateProject } from "~/server/trpc/procedures/updateProject";
import { deleteProject } from "~/server/trpc/procedures/deleteProject";
import { getProject } from "~/server/trpc/procedures/getProject";
import { getProjectBySlug } from "~/server/trpc/procedures/getProjectBySlug";
import { listProjects } from "~/server/trpc/procedures/listProjects";
import { listCVEducation } from "~/server/trpc/procedures/listCVEducation";
import { listCVExperience } from "~/server/trpc/procedures/listCVExperience";
import { listCVActivities } from "~/server/trpc/procedures/listCVActivities";
import { listCVCertifications } from "~/server/trpc/procedures/listCVCertifications";
import { listCVSkills } from "~/server/trpc/procedures/listCVSkills";
import { listCVLanguages } from "~/server/trpc/procedures/listCVLanguages";
import { createCVEducation } from "~/server/trpc/procedures/createCVEducation";
import { updateCVEducation } from "~/server/trpc/procedures/updateCVEducation";
import { deleteCVEducation } from "~/server/trpc/procedures/deleteCVEducation";
import { createCVExperience } from "~/server/trpc/procedures/createCVExperience";
import { updateCVExperience } from "~/server/trpc/procedures/updateCVExperience";
import { deleteCVExperience } from "~/server/trpc/procedures/deleteCVExperience";
import { createCVActivity } from "~/server/trpc/procedures/createCVActivity";
import { updateCVActivity } from "~/server/trpc/procedures/updateCVActivity";
import { deleteCVActivity } from "~/server/trpc/procedures/deleteCVActivity";
import { createCVCertification } from "~/server/trpc/procedures/createCVCertification";
import { updateCVCertification } from "~/server/trpc/procedures/updateCVCertification";
import { deleteCVCertification } from "~/server/trpc/procedures/deleteCVCertification";
import { createCVSkill } from "~/server/trpc/procedures/createCVSkill";
import { updateCVSkill } from "~/server/trpc/procedures/updateCVSkill";
import { deleteCVSkill } from "~/server/trpc/procedures/deleteCVSkill";
import { createCVLanguage } from "~/server/trpc/procedures/createCVLanguage";
import { updateCVLanguage } from "~/server/trpc/procedures/updateCVLanguage";
import { deleteCVLanguage } from "~/server/trpc/procedures/deleteCVLanguage";

export const appRouter = createTRPCRouter({
  submitContactForm,
  adminLogin,
  adminLogout,
  verifyAdminToken,
  getMinioBaseUrl,
  generateUploadUrl,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  getBlogPost,
  listBlogPosts,
  createProject,
  updateProject,
  deleteProject,
  getProject,
  getProjectBySlug,
  listProjects,
  listCVEducation,
  listCVExperience,
  listCVActivities,
  listCVCertifications,
  listCVSkills,
  listCVLanguages,
  createCVEducation,
  updateCVEducation,
  deleteCVEducation,
  createCVExperience,
  updateCVExperience,
  deleteCVExperience,
  createCVActivity,
  updateCVActivity,
  deleteCVActivity,
  createCVCertification,
  updateCVCertification,
  deleteCVCertification,
  createCVSkill,
  updateCVSkill,
  deleteCVSkill,
  createCVLanguage,
  updateCVLanguage,
  deleteCVLanguage,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
