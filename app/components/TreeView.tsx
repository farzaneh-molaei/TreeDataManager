"use client";
import Box from '@mui/material/Box';
import { RichTreeView } from '@mui/x-tree-view/RichTreeView';
import { treeItemClasses } from '@mui/x-tree-view/TreeItem';
import { TreeViewBaseItem } from '@mui/x-tree-view/models';
import { useState } from 'react';
import { initialList } from '../const/treeItems';
import { CustomTreeItem } from '../styles/customTree';
import MenuComponent from './Menu';

export default function TreeViewComponent() {
  const [list, setList] = useState(initialList);
  const [contextMenu, setContextMenu] = useState<{
    mouseX: number;
    mouseY: number;
    item: TreeViewBaseItem | null;
  } | null>(null);

  const handleContextMenu = (event: React.MouseEvent, itemId: string) => {
    event.preventDefault();
    const item = findItem(list, itemId);
    setContextMenu(
      contextMenu === null
        ? {
          mouseX: event.clientX - 2,
          mouseY: event.clientY - 4,
          item,
        }
        : null
    );
  };

  const findItem = (items: TreeViewBaseItem[], id: string): TreeViewBaseItem | null => {
    for (const item of items) {
      if (item.id === id) return item;
      if (item.children) {
        const found = findItem(item.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  return (
    <Box sx={{ minHeight: 352, minWidth: 250 }}>
      <RichTreeView
        items={list}
        slots={{
          item: (props) => {
            const currentItem = findItem(list, props.itemId as string);
            return (<CustomTreeItem
              {...props}
              sx={[
                props.itemId == '1' && {
                  [`&>.${treeItemClasses.content}::before`]: {
                    display: "none !important"
                  },
                  [`&>.${treeItemClasses.content}::after`]: {
                    display: "none !important"
                  }
                },
                !currentItem?.children?.length && {
                  [`& .${treeItemClasses.groupTransition}::after`]: {
                    display: "none !important"
                  },
                  [`& .${treeItemClasses.content}`]: {
                    [`&[data-expanded] .${treeItemClasses.label}`]: {
                      backgroundColor: '#fff',
                      color: '#424242'
                    },
                  },
                }
              ]}
              label={
                <div
                  onContextMenu={(e) =>
                    handleContextMenu(e, props.itemId as string)
                  }
                >
                  {props.label}
                </div>
              }
            />
            );
          },
        }}
      />
      <MenuComponent
        contextMenu={contextMenu}
        setContextMenu={setContextMenu}
        list={list}
        setList={setList}
      />
    </Box>
  );
}