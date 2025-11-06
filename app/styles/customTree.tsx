
import { alpha, styled } from '@mui/material/styles';
import { TreeItem, treeItemClasses } from '@mui/x-tree-view/TreeItem';


export const CustomTreeItem = styled(TreeItem)(({ theme }) => ({
    display: 'flex !important',
    [`& li:last-child>.${treeItemClasses.content}::before`]: {
        borderRadius: "0px",
        borderWidth: "0px"
    },
    [`& .${treeItemClasses.content}`]: {
        borderRadius: theme.spacing(0.5),
        alignItems: 'baseline',
        padding: theme.spacing(0.5, 1),
        margin: theme.spacing(0.2, 0),
        width: 'unset',
        position: 'relative',
        [`& .${treeItemClasses.label}`]: {
            fontSize: '0.8rem',
            fontWeight: 500,
            border: '1px solid #d78688',
            borderRadius: theme.spacing(0.5),
            padding: theme.spacing(0.5, 1),
            width: '200px',
        },
        [`&[data-expanded] .${treeItemClasses.label}`]: {
            backgroundColor: '#d78688',
            color: '#fff'
        },
    },
    [`& .${treeItemClasses.content}::before`]: {
        content: '""',
        position: "absolute",
        top: "19px",
        right: "-18px",
        width: "20px",
        height: "calc(100% + 5px)",
        borderColor: `${alpha(theme.palette.text.primary, 0.4)}`,
        borderWidth: "0px 2px 2px 0px",
        borderRadius: "15px 0px"
    },
    [`& .${treeItemClasses.content}::after`]: {
        content: '""',
        position: "absolute",
        top: "14px",
        right: "-8px",
        width: "11px",
        height: "11px",
        border: `2px solid ${alpha(theme.palette.text.primary, 0.4)}`,
        borderWidth: "0px 0px 2px 2px",
        transform: 'rotate(45deg)'
    },
    [`& .${treeItemClasses.content}[data-selected]`]: {
        backgroundColor: '#fff',
    },
    [`& .${treeItemClasses.content}[data-selected]:hover`]: {
        backgroundColor: '#fff',
    },
    [`& .${treeItemClasses.iconContainer}`]: {
        width: '0px',
        display: 'none',
    },
    [`& .${treeItemClasses.groupTransition}`]: {
        marginRight: 15,
        paddingRight: 18,
        position: 'relative'
    },
    [`& .${treeItemClasses.groupTransition}::after`]: {
        content: '""',
        position: "absolute",
        top: "20px",
        right: "-17px",
        width: "37px",
        height: "1px",
        borderTop: `2px solid ${alpha(theme.palette.text.primary, 0.4)}`,
    },
    ...theme.applyStyles('light', {
        color: theme.palette.grey[800],
    }),
}));