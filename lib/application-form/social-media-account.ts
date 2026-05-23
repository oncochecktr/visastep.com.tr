export type SocialMediaAccount = {
  platform: string;
  identifier: string;
};

export function emptySocialMediaAccount(): SocialMediaAccount {
  return { platform: "", identifier: "" };
}

export function normalizeSocialMediaAccounts(
  accounts: SocialMediaAccount[] | undefined,
  legacyPlatform?: string,
): SocialMediaAccount[] {
  if (accounts?.length) {
    return accounts.map((a) => ({
      platform: typeof a.platform === "string" ? a.platform : "",
      identifier: typeof a.identifier === "string" ? a.identifier : "",
    }));
  }
  if (legacyPlatform?.trim()) {
    return [{ platform: legacyPlatform.trim(), identifier: "" }];
  }
  return [emptySocialMediaAccount()];
}

/** DS-160: en az bir kayıt; NONE hariç platformlarda kullanıcı adı zorunlu. */
export function validateSocialMediaAccounts(accounts: SocialMediaAccount[]): string[] {
  const missing: string[] = [];
  const filled = accounts.filter((a) => a.platform.trim());

  if (filled.length === 0) {
    missing.push("socialMediaAccounts");
    return missing;
  }

  accounts.forEach((a, index) => {
    if (!a.platform.trim()) return;
    if (a.platform !== "NONE" && !a.identifier.trim()) {
      missing.push(`socialMediaIdentifier_${index}`);
    }
  });

  return missing;
}
