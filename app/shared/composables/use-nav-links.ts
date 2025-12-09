export const useNavLinks = () => {
  const route = useRoute()
  const { t } = useI18n()

  // If has lang prefix in url
  const isActivePath = (currentPath: string) => {
    const arr = route.fullPath.split("/") // [""], ["uz"], ["news"] OR [""] ["news"]
    const cleanedArr = arr.filter((item) => item !== "uz" && item !== "ru" && item !== "en")

    return currentPath === cleanedArr.slice(0, 2).join("")
  }

  const links = computed(() => [
    { url: "/", label: t("labels.home"), isActive: isActivePath("") },
    { url: "/about-us", label: t("labels.about"), isActive: isActivePath("about-us") },
    { url: "/completed-projects", label: t("labels.completed_projects"), isActive: isActivePath("completed-projects") },
    { url: "/ready-plans", label: t("labels.ready_plans"), isActive: isActivePath("ready-plans") },
    { url: "/news", label: t("labels.news"), isActive: isActivePath("news") },
    { url: "/contacts", label: t("labels.contact"), isActive: isActivePath("contacts") }
  ])

  return links
}
