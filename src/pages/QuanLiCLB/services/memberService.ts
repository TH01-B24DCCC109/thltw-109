import { Member } from '../models/member';
import { Application } from '../models/application';

let members: Member[] = [];

export const memberService = {
  getAll: async () => Promise.resolve(members),

  createFromApplication: (app: Application) => {
    const member: Member = {
      id: crypto.randomUUID(),
      fullName: app.fullName,
      email: app.email,
      phone: app.phone,
      gender: app.gender,
      address: app.address,
      clubId: app.clubId,
      joinedAt: new Date().toISOString()
    };

    members.push(member);
  },

  transferClub: (ids: string[], newClubId: string) => {
    members = members.map(m =>
      ids.includes(m.id)
        ? { ...m, clubId: newClubId }
        : m
    );
  }
};