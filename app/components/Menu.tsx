"use client";
import { Menu, MenuItem } from '@mui/material';
import { TreeViewBaseItem } from '@mui/x-tree-view/models';
import { useState } from 'react';
import CustomizedDialogs from './dialog/AddNodeDialog';

type MenuOptions = {
  mouseX: number;
  mouseY: number;
  item: TreeViewBaseItem | null;
} | null

type Props = {
  contextMenu: MenuOptions;
  setContextMenu: (v: MenuOptions) => void;
  list: TreeViewBaseItem[];
  setList: (v: TreeViewBaseItem[]) => void;
}

export default function MenuComponent({ contextMenu, setContextMenu, list, setList }: Props) {
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [clipboard, setClipboard] = useState<TreeViewBaseItem | null>(null);
  const [isCutMode, setIsCutMode] = useState(false);

  const handleClose = () => {
    setContextMenu(null);
  };

  const handleAction = (action: string) => {
    switch (action) {
      case 'برش':
        handleCut();
        handleClose();
        break;
      case 'کپی':
        handleCopy();
        handleClose();
        break;
      case 'الصاق':
        handlePaste();
        handleClose();
        break;
      case 'حذف':
        handleCut();
        handleClose();
        break;
      case 'افزودن زیرشاخه':
        handleAdd();
        break;
      default:
        break;
    }
  };

  const handleCut = () => {
    if (!contextMenu?.item) return;
    setClipboard(contextMenu.item);
    setIsCutMode(true);
    const updatedList = removeItemById(list, contextMenu.item.id);
    setList(updatedList);
    setContextMenu(null);
  };

  const handleCopy = () => {
    if (!contextMenu?.item) return;
    setClipboard(JSON.parse(JSON.stringify(contextMenu.item)));
    setIsCutMode(false);
  };

  const handlePaste = () => {
    if (!clipboard) return;
    let itemToAdd = clipboard;
    if (!isCutMode) {
      const assignUniqueIds = (item: TreeViewBaseItem): TreeViewBaseItem => {
        const uniqueId = `${item.id}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        const newChildren = item.children?.map(assignUniqueIds);
        return { ...item, id: uniqueId, children: newChildren };
      };
      itemToAdd = assignUniqueIds(itemToAdd);
    }
    addItemToList(itemToAdd);
  }

  const addItemToList = (newItem: TreeViewBaseItem) => {
    if (!contextMenu?.item) return;
    const targetId = contextMenu?.item.id;
    const addChildById = (
      items: TreeViewBaseItem[],
      targetId: string,
      child: TreeViewBaseItem
    ): TreeViewBaseItem[] => {
      return items.map((item) => {
        if (item.id === targetId) {
          const children = item.children ? [...item.children, child] : [child];
          return { ...item, children };
        } else if (item.children) {
          return { ...item, children: addChildById(item.children, targetId, child) };
        }
        return item;
      });
    };

    const updatedList = addChildById(list, targetId, newItem);
    setList(updatedList);
    setContextMenu(null);
    setClipboard(null);
  };

  const handleAdd = () => {
    setOpenAddDialog(true);
  }

  const onAddNewNode = (title: string) => {
    console.log(contextMenu)
    const newItem = { label: title, id: `${Date.now()}_${Math.floor(Math.random() * 1000)}` };
    addItemToList(newItem);
  }

  const removeItemById = (items: TreeViewBaseItem[], idToRemove: string): TreeViewBaseItem[] => {
    return items
      .filter(item => item.id !== idToRemove)
      .map(item => {
        if (item.children) {
          const newChildren = removeItemById(item.children, idToRemove);
          return { ...item, children: newChildren };
        }
        return item;
      });
  };

  return (
    <>
      <Menu
        open={contextMenu !== null}
        onClose={handleClose}
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
      >
        <MenuItem onClick={() => handleAction("برش")} disabled={Boolean(contextMenu?.item?.children?.length)}>برش</MenuItem>
        <MenuItem onClick={() => handleAction("کپی")}>کپی</MenuItem>
        <MenuItem onClick={() => handleAction("الصاق")}>الصاق</MenuItem>
        <MenuItem onClick={() => handleAction("حذف")} disabled={Boolean(contextMenu?.item?.children?.length)}>حذف</MenuItem>
        <MenuItem onClick={() => handleAction("افزودن زیرشاخه")}>
          افزودن زیرشاخه
        </MenuItem>
        <MenuItem onClick={() => handleAction("حذف")}>حذف</MenuItem>
      </Menu>
      <CustomizedDialogs
        open={openAddDialog}
        setOpen={setOpenAddDialog}
        onSubmitForm={onAddNewNode}
      />
    </>
  );
}