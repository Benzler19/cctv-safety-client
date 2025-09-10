const accessMenu = ({ PERMISSIONS }) => {
  const menuItems = [];
  const menuprojectItems = [];

  const _checkPermission = (data) => {
    if (Array.isArray(PERMISSIONS)) {
      const permission = PERMISSIONS.find(
        (item) => item.menu_name_en  === data && item.permission_view === 1
      );
      return permission !== undefined;
    }
    return false;
  };

  if (_checkPermission("home")) {
    menuItems.push({
      tag: "NavItem",
      name: "หน้าหลัก",
      icon: "pi pi-home",
      to: "/smart-ccoc",
    });

     if (_checkPermission("project")) {
      menuItems.push({
        tag: "NavItem",
        name: "โครงการ",
        icon: "pi pi-building",
        to: "/project",
      });
    }

    if (_checkPermission("site")) {
      menuItems.push({
        tag: "NavItem",
        name: "ไซต์งาน",
        icon: "pi pi-map",
        to: "/site",
      });
    }

    if (_checkPermission("device")) {
      menuItems.push({
        tag: "NavItem",
        name: "กล้องวงจรปิด",
        icon: "pi pi-video",
        to: "/device",
      });
    }

    if (_checkPermission("history-offline")) {
      menuItems.push({
        tag: "NavItem",
        name: "กล้องออฟไลน์",
        icon: "pi pi-info-circle",
        to: "/history-offline",
      });
    }

     if (_checkPermission("permission")) {
      menuItems.push({
        tag: "NavItem",
        name: "สิทธิ์การใช้งาน",
        icon: "pi pi-key",
        to: "/permission",
      });
    }

      if (_checkPermission("user")) {
      menuItems.push({
        tag: "NavItem",
        name: "ผู้ใช้งาน",
        icon: "pi pi-user",
        to: "/user",
      });
    }

    return { menuprojectItems, menuItems };
  }
};

export default accessMenu;
