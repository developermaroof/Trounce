import { createHash } from "crypto";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import {
  Agency,
  AgencyImage,
  Member,
  Post,
  PostMedia,
  SocialAccount,
  User,
  Workspace,
  WorkspaceUser,
} from "./models";

export const DEMO_EMAIL = "demo@trounce.dev";
const DEMO_PASSWORD = "demo1234";
const DEMO_USER_NAME = { firstName: "Demo", lastName: "User" };
const DEMO_AGENCY_NAME = "Demo Agency";
const DEMO_WORKSPACE_NAME = "Demo Workspace";

// Every business, handle and person below is invented.
const ACCOUNTS = [
  { platform: "facebook", username: "Maplenook Cafe (demo)" },
  { platform: "instagram", username: "@maplenook_demo" },
  { platform: "linkedin", username: "Brightfern Studio (demo)" },
  { platform: "twitter", username: "@brightfern_demo" },
];

const MEMBERS = [
  { name: "Nora Fieldwick", email: "nora@example.com", role: "manager" },
  { name: "Theo Marlowe", email: "theo@example.com", role: "member" },
  { name: "Lina Ashgrove", email: "lina@example.com", role: "client" },
];

// In calendar order: the first post lands on day 1, the last on the final day.
const POSTS = [
  { platform: "instagram", approvalStatus: "approved", labels: "launch, menu", caption: "New month, new menu. Swipe to see our maple oat latte. ☕ #coffeetime" },
  { platform: "linkedin", approvalStatus: "approved", labels: "hiring", caption: "We are hiring a junior designer at Brightfern Studio. You will work with a small team on real client projects. Send us your portfolio." },
  { platform: "facebook", approvalStatus: "rejected", labels: "event", caption: "Live acoustic night this Friday at Maplenook Cafe. Doors open at 7 pm. Tag a friend you would bring!" },
  { platform: "instagram", approvalStatus: "approved", labels: "behind the scenes", caption: "A quiet morning in the kitchen. Fresh cinnamon rolls at 8 am. 🥐 #bakery" },
  { platform: "facebook", approvalStatus: "approved", labels: "offer", caption: "Bring a friend this week and get two coffees for the price of one. See you at the cafe!" },
  { platform: "instagram", approvalStatus: "pending", labels: "product", caption: "Our new ceramic mugs are here. Which color is yours? 💜 #handmade" },
  { platform: "linkedin", approvalStatus: "pending", labels: "case study", caption: "How we rebuilt a small shop's website in two weeks, and three lessons we learned about scope, content and testing." },
  { platform: "facebook", approvalStatus: "approved", labels: "opening hours", caption: "We are opening one hour earlier on weekends. Come in from 7 am for breakfast." },
  { platform: "instagram", approvalStatus: "pending", labels: "community", caption: "Thank you to everyone who joined our latte art class. Save this post for the next date. 🎨 #latteart" },
  { platform: "facebook", approvalStatus: "rejected", labels: "survey", caption: "Which cake should we bring back? Carrot, lemon or walnut? Tell us in the comments." },
  { platform: "twitter", approvalStatus: "approved", labels: "tips", caption: "Design tip: if everything is bold, nothing is bold." },
  { platform: "instagram", approvalStatus: "pending", labels: "recap", caption: "That's a wrap for this month. Double tap for your favorite moment. ✨ #monthlyrecap" },
];

type Id = mongoose.Types.ObjectId;

// The same item always gets the same _id, so two seeds running at once (or one
// running twice) can never create a second copy.
function seedId(workspaceId: Id, key: string): Id {
  const hash = createHash("sha1").update(`${workspaceId}:${key}`).digest("hex");
  return new mongoose.Types.ObjectId(hash.slice(0, 24));
}

function isDuplicateKeyError(err: unknown): boolean {
  return (err as { code?: number })?.code === 11000;
}

async function insertMissing(insert: Promise<unknown>) {
  try {
    await insert;
  } catch (err) {
    if (!isDuplicateKeyError(err)) throw err;
  }
}

// Finds or creates the demo user, agency and main workspace. Always resolves to
// the oldest ones, so extra workspaces made by visitors are never picked.
export async function ensureDemoWorkspace() {
  let user = await User.findOne({ email: DEMO_EMAIL });
  if (!user) {
    user = await User.create({
      email: DEMO_EMAIL,
      password: await bcrypt.hash(DEMO_PASSWORD, 10),
      ...DEMO_USER_NAME,
    });
  }
  const agency =
    (await Agency.findOne({ userId: user._id }).sort({ _id: 1 })) ??
    (await Agency.create({ name: DEMO_AGENCY_NAME, userId: user._id }));

  let workspace = await Workspace.findOne({
    agencyId: agency._id,
    userId: user._id,
  }).sort({ _id: 1 });
  if (!workspace) {
    workspace = await Workspace.create({
      name: DEMO_WORKSPACE_NAME,
      userId: user._id,
      agencyId: agency._id,
    });
    await WorkspaceUser.create({
      workspaceId: workspace._id,
      userId: user._id,
      isPrimary: true,
    });
  }
  return { user, agency, workspace };
}

// Fills one workspace with sample accounts, posts and team members.
export async function seedDemoData(workspaceId: Id, userId: Id) {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  const accounts = ACCOUNTS.map((account) => ({
    _id: seedId(workspaceId, `account:${account.platform}`),
    workspaceId,
    accountId: `demo-${account.platform}`,
    ...account,
  }));

  const posts = POSTS.map((post, i) => {
    // Evenly spread from the first to the last day of this month. Late morning
    // UTC keeps the same calendar day in most time zones.
    const day = 1 + Math.round((i * (daysInMonth - 1)) / (POSTS.length - 1));
    const postDate = new Date(Date.UTC(year, month, day, 9 + (i % 3), 30));
    // A post from the past can't still be waiting for approval.
    const isPast = postDate < now;
    const approvalStatus =
      isPast && post.approvalStatus === "pending" ? "approved" : post.approvalStatus;
    return {
      ...post,
      _id: seedId(workspaceId, `post:${i}`),
      approvalStatus,
      postDate,
      platformId: `demo-${post.platform}`,
      workspaceId,
      userId,
    };
  });

  const members = MEMBERS.map((member) => ({
    ...member,
    _id: seedId(workspaceId, `member:${member.email}`),
    workspaceId,
  }));

  await Promise.all([
    insertMissing(SocialAccount.insertMany(accounts, { ordered: false })),
    insertMissing(Post.insertMany(posts, { ordered: false })),
    insertMissing(Member.insertMany(members, { ordered: false })),
  ]);
  return { accounts: accounts.length, posts: posts.length, members: members.length };
}

export async function isWorkspaceEmpty(workspaceId: Id): Promise<boolean> {
  const found = await Promise.all([
    Post.exists({ workspaceId }),
    SocialAccount.exists({ workspaceId }),
    Member.exists({ workspaceId }),
  ]);
  return found.every((doc) => doc === null);
}

// Puts the demo agency back to its starting point. Every delete is limited to
// workspaces that belong to both the demo agency and the demo user. The user,
// agency and main workspace keep their ids, so logged-in visitors stay logged in.
export async function resetDemoData() {
  const { user, agency, workspace } = await ensureDemoWorkspace();

  const owned = await Workspace.find({ agencyId: agency._id, userId: user._id })
    .select("_id")
    .lean<{ _id: Id }[]>();
  const workspaceIds = owned.map((w) => w._id);
  const extraIds = workspaceIds.filter((id) => !id.equals(workspace._id));

  const oldPosts = await Post.find({ workspaceId: { $in: workspaceIds } })
    .select("_id")
    .lean<{ _id: Id }[]>();
  await PostMedia.deleteMany({ postId: { $in: oldPosts.map((p) => p._id) } });
  await Promise.all([
    Post.deleteMany({ workspaceId: { $in: workspaceIds } }),
    SocialAccount.deleteMany({ workspaceId: { $in: workspaceIds } }),
    Member.deleteMany({ workspaceId: { $in: workspaceIds } }),
    AgencyImage.deleteMany({ agencyId: agency._id }),
    WorkspaceUser.deleteMany({ workspaceId: { $in: extraIds } }),
    Workspace.deleteMany({ _id: { $in: extraIds } }),
    User.updateOne({ _id: user._id }, DEMO_USER_NAME),
    Agency.updateOne({ _id: agency._id }, { name: DEMO_AGENCY_NAME }),
    Workspace.updateOne({ _id: workspace._id }, { name: DEMO_WORKSPACE_NAME }),
  ]);

  return seedDemoData(workspace._id, user._id);
}
